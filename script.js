function replaceAll() {
    const input = document.getElementById('input1').value;
    const output = document.getElementById('output1');
    
    const result = input.trim().replace(/\s+/g, '');
    output.textContent = result;
    output.classList.remove('empty');
}

function searchWord() {
    const sentence = document.getElementById('sentence2').value;
    const word = document.getElementById('word2').value;
    const output = document.getElementById('output2');
    
    const result = sentence.includes(word) ? 'Found' : 'Not Found';
    output.textContent = result;
    output.classList.remove('empty');
}

function replaceWord() {
    const sentence = document.getElementById('sentence3').value;
    const oldWord = document.getElementById('oldWord3').value;
    const newWord = document.getElementById('newWord3').value;
    const output = document.getElementById('output3');
    
    const result = sentence.replace(oldWord, newWord);
    output.textContent = result;
    output.classList.remove('empty');
}

function countCharacters() {
    const input = document.getElementById('input4').value;
    const output = document.getElementById('output4');
    
    const result = input.trim().length;
    output.textContent = result;
    output.classList.remove('empty');
}

function emailCheck() {
    const email = document.getElementById('email5').value;
    const output = document.getElementById('output5');
    
    const result = email.includes('@') ? 'Valid' : 'Invalid';
    output.textContent = result;
    output.classList.remove('empty');
}