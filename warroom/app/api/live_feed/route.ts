import { generateComment } from '@/lib/mockData';

export const dynamic = 'force-dynamic';

export async function GET() {
    const encoder = new TextEncoder();

    const stream = new ReadableStream({
        async start(controller) {
            // Send initial data
            const sendEvent = (data: any) => {
                const message = `data: ${JSON.stringify(data)}\n\n`;
                controller.enqueue(encoder.encode(message));
            };

            // Send a new comment every 2 seconds
            const interval = setInterval(() => {
                const comment = generateComment();
                sendEvent(comment);
            }, 2000);

            // Send keep-alive every 30 seconds
            const keepAlive = setInterval(() => {
                controller.enqueue(encoder.encode(': keep-alive\n\n'));
            }, 30000);

            // Cleanup on close
            const cleanup = () => {
                clearInterval(interval);
                clearInterval(keepAlive);
            };

            // Handle client disconnect
            setTimeout(() => {
                cleanup();
            }, 3600000); // 1 hour max

            return () => cleanup();
        },
    });

    return new Response(stream, {
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
        },
    });
}
