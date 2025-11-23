
function submitScore() {
  let a = document.getElementById('a').value;
  let b = document.getElementById('b').value;

  if(a === '' || b === '') {
    document.getElementById('result').innerHTML = 'Mohon masukkan skor!';
    return;
  }

  document.getElementById('result').innerHTML =
    'Tebakan berhasil dikirim: ' + a + ' - ' + b;
}
