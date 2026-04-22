const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby85q2VBhbrPnYPnFl_HybJs7IQ-2yHxTLiPKyFTxUQHs--dVimkZoW2rapB3h4hY0-/exec";

["formCitas","formExpediente"].forEach(id=>{
    const form = document.getElementById(id);
    if (!form) return;

    form.addEventListener("submit", e=>{
        e.preventDefault();

        fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            body: new FormData(form),
            mode: "no-cors" // 🔥 evita bloqueo
        });

        alert("✅ Enviado (verifica en tu Sheet)");
        form.reset();
    });
});