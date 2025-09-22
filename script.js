function calculate(operation) {
    // Mendapatkan nilai input
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    
    const resultElement = document.getElementById('result');
    const errorElement = document.getElementById('error-message');
    
    // Reset error message
    errorElement.textContent = '';
    
    // Validasi input - periksa apakah input kosong atau bukan angka
    if (num1.trim() === '' || num2.trim() === '') {
        errorElement.textContent = 'INPUT TIDAK VALID. MASUKAN ANGKA YANG BENAR';
        resultElement.textContent = ''; // Kosongkan area hasil saat error
        return;
    }
    
    // Konversi ke angka
    const num1Value = parseFloat(num1);
    const num2Value = parseFloat(num2);
    
    // Periksa apakah konversi berhasil
    if (isNaN(num1Value) || isNaN(num2Value)) {
        errorElement.textContent = 'INPUT TIDAK VALID. MASUKAN ANGKA YANG BENAR';
        resultElement.textContent = ''; // Kosongkan area hasil saat error
        return;
    }
    
    let result;
    
    // Melakukan perhitungan berdasarkan operasi
    switch(operation) {
        case 'add':
            result = num1Value + num2Value;
            break;
        case 'subtract':
            result = num1Value - num2Value;
            break;
        case 'multiply':
            result = num1Value * num2Value;
            break;
        case 'divide':
            if (num2Value === 0) {
                errorElement.textContent = 'Tidak dapat membagi dengan nol!';
                resultElement.textContent = ''; // Kosongkan area hasil saat error
                return;
            }
            result = num1Value / num2Value;
            break;
        default:
            result = 0;
    }
    
    // Menampilkan hasil
    resultElement.textContent = result;
}