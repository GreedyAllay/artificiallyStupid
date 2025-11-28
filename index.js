//scan through all the text, and see what word comes after another the most, the index it like that
console.log('starting stuff')
const log = document.getElementById('log').textContent

let source
const connections = {}
const words = []
const network = {}

getData()
async function getData() {
  const url = "source.txt";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    source = await response.text();
    console.log(source)
    seperateWords()
  } catch (error) {
    console.error(error.message);
  }
}

function seperateWords() {
    const text = source.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"")
    console.log(text)

    wordIndexes = []
    let j = 0
    for(let i = 0; i < text.length; i++) {
        if(text[i] == " ") {
            wordIndexes[j] = i
            j++
        }
    }
    console.log(wordIndexes.length)
    console.log(wordIndexes)
    for(let i = 0; i < wordIndexes.length; i++) {
        words[i] = text.slice(wordIndexes[i-1]+1, wordIndexes[i])
    }
    console.log(words)
    console.log(words[1])
    console.log(words[5])
    setConnections()
}

function setConnections() {
    for(let i = 0; i < words.length; i++) {
        connections[words[i]] = []
    }
    for(let i = 0; i < words.length; i++) {
        connections[words[i]].push(words[i+1])
    }
    sortByAmount()
}

function sortByAmount() {
    const keys = Object.keys(connections)
    keys.forEach(key => {
        const wordCounts = {}
        const values = connections[key]
        console.log("values "+values)
        for(let i = 0; i < values.length; i++) {
            wordCounts[values[i]] = 0
        }
        for(let i = 0; i < values.length; i++) {
            wordCounts[values[i]] += 1
        }
        console.log("word counts "+JSON.stringify(wordCounts))
    })
    generateSentence('child')
}

function generateSentence(key) {
    let length = 100
    let currentWord = key
    let output = ""
    for(let i = 0; i < length; i++) {
        let values = connections[currentWord]
        if(!values) {values = 'child'}
        const newWord = values[random(0, values.length -1)]
        output = output + " " + newWord
        currentWord = newWord
        console.log(newWord)
    }
    alert(output)
    console.log(output)
}

function random(min, max) {
  return Math.round(Math.random() * (max - min) + min);
}