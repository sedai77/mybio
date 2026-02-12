const puppeteer = require('puppeteer');
const path = require('path');

const sites = [
    { name: 'volantesoft', url: 'https://volantesoft.com/' },
    { name: 'aspencapital', url: 'https://theaspencapital.com/' },
    { name: 'dearbornone', url: 'https://dearbornone.com/' },
    { name: 'ana1983', url: 'https://ana1983.org/' },
    { name: 'springeventhub', url: 'https://www.springseventhub.com/' },
    { name: 'nepalchunab', url: 'https://nepalchunab.xyz/' },
    { name: 'enewsnepal', url: 'http://enewsnepal.com/' },
];

(async () => {
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
        executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    });

    for (const site of sites) {
        try {
            console.log(`Capturing ${site.name} (${site.url})...`);
            const page = await browser.newPage();
            await page.setViewport({ width: 1280, height: 800 });
            await page.goto(site.url, { waitUntil: 'networkidle2', timeout: 30000 });
            // Wait a bit for animations/lazy loads
            await new Promise(r => setTimeout(r, 2000));
            await page.screenshot({
                path: path.join(__dirname, 'thumbnails', `${site.name}.jpg`),
                type: 'jpeg',
                quality: 85
            });
            await page.close();
            console.log(`  ✓ ${site.name} captured`);
        } catch (err) {
            console.error(`  ✗ ${site.name} failed: ${err.message}`);
        }
    }

    await browser.close();
    console.log('Done!');
})();
