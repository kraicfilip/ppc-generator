document.getElementById('generate').addEventListener('click', async () => {
    const data = {
        url: document.getElementById('url').value,
        product: document.getElementById('product').value,
        campaign: document.getElementById('campaign').value, // default: search_ppp
        content: document.getElementById('content').value,
        campaignType: document.getElementById('campaignType').value
    };

    // Sestavení UTM URL dle tvého zadání
    const baseUrl = data.url.split('?')[0];
    const utmUrl = `${baseUrl}?utm_source=google&utm_medium=cpc&utm_campaign=${data.campaign}&utm_content=${data.content}&utm_term={keyword}`;
    const urlParams = `utm_source=google&utm_medium=cpc&utm_campaign=content_fo&utm_content={creative}&utm_term={keyword}`;

    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '<div class="text-blue-400">Generuji strategii...</div>';

    try {
        const response = await fetch('/api/generate-ads', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        
        resultDiv.innerHTML = `
            <div class="space-y-6">
                <section class="bg-slate-900 p-6 rounded-lg">
                    <h2 class="text-xl font-bold text-blue-400 mb-2">Měřící šablona</h2>
                    <p class="text-xs font-mono bg-slate-950 p-2 rounded mb-2">URL: ${utmUrl}</p>
                    <p class="text-xs font-mono bg-slate-950 p-2 rounded">Parametr přípony: ${urlParams}</p>
                </section>

                <section>
                    <h2 class="text-xl font-bold text-blue-400 mb-4">Návrhy podstránek</h2>
                    <ul class="list-decimal pl-5 space-y-1">${result.landing_pages.map(lp => `<li>${lp}</li>`).join('')}</ul>
                </section>

                <section class="grid md:grid-cols-2 gap-6">
                    <div><h3 class="font-bold">Nadpisy:</h3><ul class="text-sm list-disc pl-4">${result.headlines.map(h => `<li>${h}</li>`).join('')}</ul></div>
                    <div><h3 class="font-bold">Popisy:</h3><ul class="text-sm list-disc pl-4">${result.descriptions.map(d => `<li>${d}</li>`).join('')}</ul></div>
                </section>
            </div>
        `;
    } catch (err) {
        resultDiv.innerHTML = '<div class="text-red-400">Chyba generování.</div>';
    }
});
