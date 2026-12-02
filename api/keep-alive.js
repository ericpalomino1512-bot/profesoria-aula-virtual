const SUPABASE_URL = 'https://abuwxwryefnqnfizvbuy.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_KbNfP6qjHXdm-xQtHxJ48g_HHM-mMCJ';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/authorized_teachers?select=email&limit=1`,
      {
        method: 'GET',
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Accept: 'application/json',
        },
      }
    );

    if (!response.ok) {
      const bodyText = await response.text().catch(() => '');
      return res.status(502).json({
        ok: false,
        supabaseStatus: response.status,
        error: bodyText.slice(0, 300),
        timestamp: new Date().toISOString(),
      });
    }

    const rows = await response.json().catch(() => []);

    return res.status(200).json({
      ok: true,
      supabaseStatus: response.status,
      rowsRead: Array.isArray(rows) ? rows.length : 0,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Unknown error',
      timestamp: new Date().toISOString(),
    });
  }
}
