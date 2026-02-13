const form = document.getElementById("contactForm")
const message = document.getElementById("formMessage")

form.addEventListener("submit", async function (e) {
  e.preventDefault()

  const formData = new FormData(form)

  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: formData,
      headers: {
        Accept: "application/json"
      }
    })

    if (response.ok) {
      message.style.display = "block"
      message.className = "form-message success"
      message.textContent = "Mensagem enviada com sucesso! 🚀"
      form.reset()
    } else {
      throw new Error("Erro no envio")
    }

  } catch (error) {
    message.style.display = "block"
    message.className = "form-message error"
    message.textContent = "Erro ao enviar. Tente novamente."
  }
})