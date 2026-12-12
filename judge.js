(function () {
  function normalize(text) {
    return text.replace(/[ァ-ヶヽヾ]/gu, c => String.fromCharCode(c.charCodeAt(0) - 96))
      .replace(/[\s\p{P}\p{S}]/gu, '')
  }

  function isCorrect(transcript, entry) {
    return normalize(transcript) === normalize(entry.wordReading)
      || transcript.trim() === entry.word
  }

  const Judge = { normalize, isCorrect }
  if (typeof module !== 'undefined') module.exports = Judge
  else window.Judge = Judge
})()
