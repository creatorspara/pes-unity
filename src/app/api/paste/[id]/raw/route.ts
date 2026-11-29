export async function GET() {
  return new Response(
    "Direct raw copying and text export is disabled on PES Unity Pastes. Please open the verified links directly on the paste page.",
    {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    }
  );
}
