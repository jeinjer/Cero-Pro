export default async function handler(req, res) {
  try {
    const channelId = 'UCcI-XvMcGLpxra7-aooGlGg';
    const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
    
    const response = await fetch(url);
    if (!response.ok) {
      res.status(response.status).send(`Failed to fetch RSS: ${response.statusText}`);
      return;
    }
    
    const xml = await response.text();
    
    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1200');
    res.status(200).send(xml);
  } catch (error) {
    console.error('Error fetching YouTube RSS:', error);
    res.status(500).send('Internal Server Error');
  }
}
