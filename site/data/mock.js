/* Mock data for Grade 2B English (simulated, for the static mockup only).
   The four language skills, split into 8 sub-skill columns (see `strands`).
   skills: one letter per skill in SKILLS order. m = mastered, d = developing, n = needs support, x = not started.
   band: good | watch | refer | esl | pending (awaiting parent consent). Counts: 21 / 5 / 1 / 2 / 3 = 32. */
window.MOCK = {
  className: 'Grade 2B English',
  skills: ['Letter sounds', 'Decoding', 'Fluency', 'Understanding', 'Letter forming', 'Spelling', 'Listening', 'Speaking'],
  strands: [['Read', 4, 'read'], ['Write', 2, 'write'], ['Listen', 1, 'listen'], ['Speak', 1, 'speak']],
  children: [
    ['Ayaan', 'mnddddmm', 'watch'], ['Rafa', 'mmmmmmmm', 'good'], ['Tanvir', 'mdndmdmd', 'watch'], ['Nabila', 'mmdmmmmm', 'good'],
    ['Arian', 'mmmmmdmm', 'good'], ['Zara', 'mmmmmmmm', 'good'], ['Samiha', 'dnddddmm', 'watch'], ['Rayan', 'mmmmmmmm', 'good'],
    ['Ishraq', 'mmmmmdmm', 'good'], ['Maliha', 'mmmmmmmm', 'good'], ['Farhan', 'mdmmmmdm', 'good'], ['Tasnim', 'mmmmmmmm', 'good'],
    ['Adiba', 'mmmmmdmm', 'good'], ['Nafis', 'dmmmmmmd', 'good'], ['Raisa', 'mmdmmmmm', 'good'], ['Arnob', 'nnndnnmm', 'refer'],
    ['Labiba', 'mnddmmmd', 'watch'], ['Sadman', 'mmmmmmdm', 'good'], ['Mehreen', 'mmmmmmmm', 'good'], ['Tahmid', 'mdmmmmmm', 'good'],
    ['Anika', 'mmmmmdmm', 'good'], ['Shayan', 'mmdmmmmd', 'good'], ['Nusaiba', 'mmmmmmmm', 'good'], ['Rehan', 'dndddmmm', 'watch'],
    ['Fariha', 'mmmmmmmd', 'good'], ['Zayan', 'mmdnmmnn', 'esl'], ['Inaya', 'mmddmdnd', 'esl'], ['Saad', 'mdmmmmxx', 'pending'],
    ['Mahira', 'mmmmmmmm', 'good'], ['Ehsan', 'mndmmmmm', 'good'], ['Prova', 'mdxxmxxx', 'pending'], ['Aditya', 'mmdxmxxx', 'pending']
  ],
  bandLabel: { good: 'On track', watch: 'Watch', refer: 'Specialist check', esl: 'English support', pending: 'Awaiting consent' }
};
