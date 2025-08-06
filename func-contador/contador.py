import string

def contator(texto):
    texto = texto.lower()

    for pontuacao in string.punctuation:
        texto = texto.replace(pontuacao, "")
    
    palavras = texto.split()
    
    contagem = {}
    for palavra in palavras:
        contagem[palavra] = contagem.get(palavra, 0) + 1
    
    return contagem

resultado = contator(input("Digite a frase: "))
print(resultado)