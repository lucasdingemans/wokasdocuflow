let blad = document.getElementById("a4-blad");
let titelVeld = document.getElementById("doc-titel");
let fontKiezer = document.getElementById("font-kiezer");
let statusTekst = document.getElementById("status-tekst");

// 1. Laad opgeslagen document bij het openen
window.onload = function() {
    let opgeslagenTekst = localStorage.getItem("docuflow_tekst");
    let opgeslagenTitel = localStorage.getItem("docuflow_titel");
    let opgeslagenFont = localStorage.getItem("docuflow_font");

    if (opgeslagenTekst) blad.innerHTML = opgeslagenTekst;
    if (opgeslagenTitel) titelVeld.value = opgeslagenTitel;
    if (opgeslagenFont) {
        blad.style.fontFamily = opgeslagenFont;
        fontKiezer.value = opgeslagenFont;
    }
};

// 2. Automatisch opslaan tijdens het typen
blad.addEventListener("input", bewaarAlles);
titelVeld.addEventListener("input", bewaarAlles);

function bewaarAlles() {
    localStorage.setItem("docuflow_tekst", blad.innerHTML);
    localStorage.setItem("docuflow_titel", titelVeld.value);
    localStorage.setItem("docuflow_font", blad.style.fontFamily);
    statusTekst.innerText = "✅ Opgeslagen";
}

// 3. Google Font veranderen op het hele blad (of geselecteerde tekst)
function veranderFont(gekozenFont) {
    blad.style.fontFamily = gekozenFont;
    bewaarAlles();
}

// 4. Opmaak toepassen (vet, schuin, kleur, grootte)
function maakOp(commando, waarde = null) {
    document.execCommand(commando, false, waarde);
    blad.focus();
    bewaarAlles();
}

// 5. Downloaden als .TXT bestand
function downloadTxt() {
    let naam = (titelVeld.value.trim() || "document") + ".txt";
    let link = document.createElement("a");
    link.href = "data:text/plain;charset=utf-8," + encodeURIComponent(blad.innerText);
    link.download = naam;
    link.click();
}

// 6. Downloaden als complete, kant-en-klare .HTML webpagina (inclusief Google Font!)
function downloadHtml() {
    let titel = titelVeld.value.trim() || "Mijn Webpagina";
    let huidigFont = blad.style.fontFamily || "'Roboto', sans-serif";
    
    let volledigeHtmlCode = 
        '<!DOCTYPE html>\n' +
        '<html lang="nl">\n' +
        '<head>\n' +
        '    <meta charset="UTF-8">\n' +
        '    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
        '    <title>' + titel + '</title>\n' +
        '    <link href="https://googleapis.com" rel="stylesheet">\n' +
        '</head>\n' +
        '<body style="font-family: ' + huidigFont + '; max-width: 800px; margin: 40px auto; padding: 20px; line-height: 1.6;">\n' +
        blad.innerHTML + '\n' +
        '</body>\n' +
        '</html>';

    let link = document.createElement("a");
    link.href = "data:text/html;charset=utf-8," + encodeURIComponent(volledigeHtmlCode);
    link.download = titel + ".html";
    link.click();
}

// 7. Downloaden / Opslaan als .PDF (opent het nette A4 print-als-PDF venster zonder werkbalken!)
function downloadPdf() {
    let titel = titelVeld.value.trim() || "Document";
    let huidigFont = blad.style.fontFamily || "'Roboto', sans-serif";
    
    let pdfVenster = window.open("", "_blank");
    pdfVenster.document.write(
        '<!DOCTYPE html><html><head><title>' + titel + '</title>' +
        '<link href="https://googleapis.com" rel="stylesheet">' +
        '</head><body style="font-family: ' + huidigFont + '; padding: 40px; line-height: 1.6;">' +
        blad.innerHTML +
        '<script>window.onload = function() { window.print(); window.close(); };<\/script>' +
        '</body></html>'
    );
    pdfVenster.document.close();
}

// 8. Nieuw leeg A4-blad
function nieuwBlad() {
    if (confirm("Wil je het blad leegmaken voor een nieuw document?")) {
        blad.innerHTML = "<p>Begin hier met typen...</p>";
        titelVeld.value = "Naamloos document";
        bewaarAlles();
    }
}
