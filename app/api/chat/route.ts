/*
 * Gemini AI Chatbot API Route
 * Created by: SAURABH VISHWAKARMA
 * Watermark: saurabh vishwakarma
 */

export const maxDuration = 30

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    console.log("[v0] Received messages:", messages)

    const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || ""

    const creatorQuestions = [
      "who made",
      "who created",
      "who built",
      "who developed",
      "who is the creator",
      "creator of",
      "made this",
      "created this",
      "built this",
    ]

    console.log("[v0] Last message:", lastMessage)
    const isAskingAboutCreator = creatorQuestions.some((question) => lastMessage.includes(question))
    console.log("[v0] Is asking about creator:", isAskingAboutCreator)

    if (isAskingAboutCreator) {
      console.log("[v0] Returning creator response")
      const creatorResponse = "Made by SAURABH VISHWAKARMA TO MNUDI"

      const encoder = new TextEncoder()
      const stream = new ReadableStream({
        start(controller) {
          const streamData = `0:${JSON.stringify({
            type: "text-delta",
            textDelta: creatorResponse,
          })}\n`
          controller.enqueue(encoder.encode(streamData))
          controller.close()
        },
      })

      return new Response(stream, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      })
    }

    const contents = messages.map((msg: any) => ({
      role: msg.role === "assistant" ? "model" : "user", // Map assistant to model for Gemini
      parts: [{ text: msg.content }],
    }))

    console.log("[v0] Formatted contents:", contents)

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": "AIzaSyA8q6s_s_VpX7VpHyNcipn500N078A_cSg",
        },
        body: JSON.stringify({
          contents,
        }),
      },
    )

    if (!response.ok) {
      const errorText = await response.text()
      console.log("[v0] API error response:", errorText)
      throw new Error(`HTTP error! status: ${response.status}, body: ${errorText}`)
    }

    const data = await response.json()
    console.log("[v0] API response:", data)

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response"

    // Create a simple streaming response for compatibility with the frontend
    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      start(controller) {
        const streamData = `0:${JSON.stringify({
          type: "text-delta",
          textDelta: text,
        })}\n`
        controller.enqueue(encoder.encode(streamData))
        controller.close()
      },
    })

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    })
  } catch (error) {
    console.error("API error:", error)
    return new Response(JSON.stringify({ error: "Failed to process request" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
