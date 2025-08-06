  function calculateIMC() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
      document.getElementById('result').textContent = "Por favor, insira valores válidos.";
      return;
    }

    const imc = weight / (height * height);
    const formattedIMC = imc.toFixed(2);

    let category = '';
    if (imc < 18.5) {
      category = 'Abaixo do peso';
    } else if (imc < 25) {
      category = 'Peso normal';
    } else if (imc < 30) {
      category = 'Sobrepeso';
    } else if (imc < 35) {
      category = 'Obesidade grau I';
    } else if (imc < 40) {
      category = 'Obesidade grau II';
    } else {
      category = 'Obesidade grau III';
    }

    document.getElementById('result').textContent = `Seu IMC é: ${formattedIMC} (${category})`;
  }