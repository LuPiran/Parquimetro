// Classe Parquimetro para calcular tempo e troco
class Parquimetro {
    constructor(valor) {
        this.valor = parseFloat(valor);
    }

    calcular() {
        if (this.valor < 1) {
            return { erro: "Valor insuficiente. O mínimo é R$ 1,00." };
        }

        // Calcular quantos blocos de R$ 0,50 acima de R$ 1,00
        const blocos = Math.floor((this.valor - 1) / 0.5);
        
        // Valor usado para o cálculo
        const valorUsado = 1 + blocos * 0.5;
        
        // Tempo em minutos
        const tempoMinutos = 30 + blocos * 30;
        
        // Troco
        const troco = this.valor - valorUsado;
        
        return { tempoMinutos, troco };
    }

    // Método auxiliar para formatar tempo
    static formatarTempo(minutos) {
        const horas = Math.floor(minutos / 60);
        const mins = minutos % 60;
        if (horas === 0) {
            return `${mins} minutos`;
        } else if (mins === 0) {
            return `${horas} hora${horas > 1 ? 's' : ''}`;
        } else {
            return `${horas} hora${horas > 1 ? 's' : ''} e ${mins} minuto${mins > 1 ? 's' : ''}`;
        }
    }

    // Método auxiliar para formatar valor
    static formatarValor(valor) {
        return `R$ ${valor.toFixed(2).replace('.', ',')}`;
    }
}

// Elementos do DOM
const valorInput = document.getElementById('valorInput');
const calcularBtn = document.getElementById('calcularBtn');
const resultadoDiv = document.getElementById('resultado');

// Event listener para o botão
calcularBtn.addEventListener('click', () => {
    const valor = valorInput.value.trim();
    
    if (valor === '' || isNaN(parseFloat(valor))) {
        resultadoDiv.innerHTML = '<p class="erro">Por favor, insira um valor válido.</p>';
        resultadoDiv.className = 'resultado erro';
        return;
    }
    
    const parquimetro = new Parquimetro(valor);
    const resultado = parquimetro.calcular();
    
    if (resultado.erro) {
        resultadoDiv.innerHTML = `<p class="erro">${resultado.erro}</p>`;
        resultadoDiv.className = 'resultado erro';
    } else {
        const tempoFormatado = Parquimetro.formatarTempo(resultado.tempoMinutos);
        const trocoFormatado = resultado.troco > 0 ? Parquimetro.formatarValor(resultado.troco) : 'R$ 0,00';
        
        resultadoDiv.innerHTML = `
            <p><strong>Tempo de permanência:</strong> ${tempoFormatado}</p>
            <p><strong>Troco:</strong> ${trocoFormatado}</p>
        `;
        resultadoDiv.className = 'resultado';
    }
});

// Limpar resultado quando o usuário começar a digitar
valorInput.addEventListener('input', () => {
    resultadoDiv.innerHTML = '';
    resultadoDiv.className = 'resultado';
});