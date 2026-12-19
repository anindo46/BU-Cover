/* ------------------------------------------------------------------
   University of Barishal — department & teacher data
   Source: https://bu.ac.bd/faculty-directory  (collected December 2026)

   HOW TO EDIT
   - Every teacher is  ["Name", "Designation"]  or  ["Name", "Designation", 1]
     where the optional 1 marks a teacher who is on study leave.
   - To add a teacher, add one line inside the right department array.
   - Students can also type any teacher manually inside the page itself.
------------------------------------------------------------------- */

window.BU_FACULTIES = [
  { id: "sci",  name: "Faculty of Science" },
  { id: "eng",  name: "Faculty of Engineering" },
  { id: "bio",  name: "Faculty of Bio-Sciences" },
  { id: "bus",  name: "Faculty of Business Studies" },
  { id: "soc",  name: "Faculty of Social Sciences" },
  { id: "arts", name: "Faculty of Arts and Humanities" },
  { id: "law",  name: "Faculty of Law" }
];

window.BU_DEPARTMENTS = [
  { code: "MTH", name: "Department of Mathematics", short: "Mathematics", faculty: "sci" },
  { code: "CHE", name: "Department of Chemistry", short: "Chemistry", faculty: "sci" },
  { code: "PHY", name: "Department of Physics", short: "Physics", faculty: "sci" },
  { code: "GLM", name: "Department of Geology and Mining", short: "Geology and Mining", faculty: "sci" },
  { code: "SDS", name: "Department of Statistics and Data Science", short: "Statistics and Data Science", faculty: "sci" },
  { code: "CSE", name: "Department of Computer Science and Engineering", short: "Computer Science and Engineering", faculty: "eng" },
  { code: "SWE", name: "Department of Soil, Water and Environment", short: "Soil, Water and Environment", faculty: "bio" },
  { code: "BOT", name: "Department of Botany", short: "Botany", faculty: "bio" },
  { code: "CDM", name: "Department of Coastal Studies and Disaster Management", short: "Coastal Studies and Disaster Management", faculty: "bio" },
  { code: "BIO", name: "Department of Biochemistry and Molecular Biology", short: "Biochemistry and Molecular Biology", faculty: "bio" },
  { code: "MKT", name: "Department of Marketing", short: "Marketing", faculty: "bus" },
  { code: "MGT", name: "Department of Management Studies", short: "Management Studies", faculty: "bus" },
  { code: "AIS", name: "Department of Accounting and Information Systems", short: "Accounting and Information Systems", faculty: "bus" },
  { code: "FIN", name: "Department of Finance and Banking", short: "Finance and Banking", faculty: "bus" },
  { code: "ECO", name: "Department of Economics", short: "Economics", faculty: "soc" },
  { code: "SOC", name: "Department of Sociology", short: "Sociology", faculty: "soc" },
  { code: "PAD", name: "Department of Public Administration", short: "Public Administration", faculty: "soc" },
  { code: "POL", name: "Department of Political Science", short: "Political Science", faculty: "soc" },
  { code: "MCJ", name: "Department of Mass Communication & Journalism", short: "Mass Communication & Journalism", faculty: "soc" },
  { code: "SOW", name: "Department of Social Work", short: "Social Work", faculty: "soc" },
  { code: "ENG", name: "Department of English", short: "English", faculty: "arts" },
  { code: "BAN", name: "Department of Bangla", short: "Bangla", faculty: "arts" },
  { code: "PHL", name: "Department of Philosophy", short: "Philosophy", faculty: "arts" },
  { code: "HIS", name: "Department of History", short: "History", faculty: "arts" },
  { code: "LAW", name: "Department of Law", short: "Law", faculty: "law" }
];

(function () {
  var P = "Professor", A = "Associate Professor", S = "Assistant Professor", L = "Lecturer";
  window.BU_TEACHERS = {
    MTH: [
      ["Dr. Md. Shafiul Alam", P], ["Dr. Muhammad Shakhawat Hossain", P], ["Dr. Bijan Krishna Saha", P],
      ["Dr. Hena Rani Biswas", P], ["Chinmayee Podder", A], ["Dr. Shekh Ahmed", A],
      ["Samima Akhter", S], ["Md. Anwarul Islam Bhuiyan", S], ["Abdullah Ahmed Foisal", S],
      ["Dr. Mahua Jahan Rupa", S], ["Shujit Kumar Bala", S], ["Md. Sagib", L], ["Fouzia Sharmin", L]
    ],
    CHE: [
      ["Dr. Gazi Jahirul Islam", P], ["Dr. Md. Masud Parvez", P], ["Dr. Halima Bagum", P], ["Dr. Md. Nazmul Kayes", P],
      ["Dr. Nahida Akter", S], ["Farzana Akter", S], ["Dr. Mahmudul Hassan Suhag", S], ["Prianka Banik", S]
    ],
    PHY: [
      ["Dr. Rahima Nasrin", A], ["Dr. Md. Khorshed Alam", A], ["Dr. Mohammad Mahfuz Alam", A],
      ["Dr. Samiran Roy", S], ["Md. Imran Hossain", S], ["Dr. Md Arif Ul Islam", S],
      ["Md. Matiur Rahman", S], ["Md Saif Ishtiaque", S], ["Md Lokman Hossen, PhD", S]
    ],
    GLM: [
      ["Dr. Dhiman Kumer Roy", P], ["Abu Jafor Mia", A], ["Sukhen Goswami", A],
      ["Muhammad Risalat Rafiq", S], ["Md. Ilias Mahmud", S], ["Md. Abdullah Salman", S],
      ["Md. Hasnat Jaman", S, 1], ["Dr. Atikul Haque Farazi", S], ["Md. Rasel Sarker", L]
    ],
    SDS: [
      ["Md. Saif Uddin Rashed", S], ["Momenul Haque Mondol", S], ["Md. Ayub Ali", S],
      ["Md. Masud Rana", L], ["Md. Al Noman", L]
    ],
    CSE: [
      ["Dr. Rahat Hossain Faisal", P], ["Dr. Md Manjur Ahmed", A], ["Md Mostafijur Rahman", S],
      ["Md Samsuddoha", S], ["Sohely Jahan", S], ["Dr. Tania Islam", S],
      ["Md. Rashid Al Asif", S], ["Md Mahbub E Noor", S]
    ],
    SWE: [
      ["Dr. Md. Jamal Uddin", P], ["Dr. Ferdouse Zaman Tanu", A], ["Anjuman Ara Rajonee", S],
      ["Ishrat Jahan Sanchary", S], ["Kazi Md. Jahangir Kabir", S], ["Afroja Nasrin", S],
      ["Sayeda Sabrina Ali", L], ["Israt Jahan Rikza", L]
    ],
    BOT: [
      ["Dr. Subroto Kumar Das", P], ["Dr. Mahin Afroz", A], ["Dr. A.T.M. Rafiqul Islam", A],
      ["Md. Uzzal Hossain", S], ["Nuram Mubina", S], ["Tania Sultana", S], ["Dr. Ishita Haider", S],
      ["Riyad Hossen", S], ["Shawon Mitra", S], ["Dr. Sonia Khan Sony", S]
    ],
    CDM: [
      ["Dr. Hafiz Ashraful Haque", P], ["Alamgir Hosain", S], ["Momtahina Mitu", L],
      ["Irteja Hasan", L], ["Eti Khan Mitu", L], ["Asim Abrar", L]
    ],
    BIO: [
      ["Dr. Rehana Parvin", A], ["Md. Sajedul Islam", S], ["MD Hasib", S], ["Fahmida Sultana Rima", S],
      ["Dr. Shaila Haque", S], ["Dr. Mst. Ziasmin Khatun", S], ["Imrul Hasan", L]
    ],
    MKT: [
      ["Dr. Md. Abdul Kaium", A], ["Nusrat Jahan", A], ["Fatema-Tuz-Zohora", A], ["Md. Mehedi Hassan", A],
      ["Md. Mahiuddin Sabbir", A], ["Dr. Md. Imran Hossain", A], ["Dr. Most. Sharmin Sultana", A],
      ["Bankim Chandra Sarker", S], ["Saima Akhter", S], ["Tasmin Jahan", S], ["Tanveer Rahman Tulib", L]
    ],
    MGT: [
      ["Dr. Md. Shakhawat Hossain", P], ["Dr. Tazizur Rahman", P], ["Dr. Md. Sohel Chowdhury", P], ["Dr. Md. Alamgir Mollah", P],
      ["Dr. Abdullah Al Masud", A], ["Nusrat Sharmin Lipy", A], ["Surajit Kumar Mondal", S],
      ["Saima Afrin Liza", S], ["Md. Mehedi Hasan Howlader", L]
    ],
    AIS: [
      ["Dr. Probir Kumar Bhowmik", P], ["Md. Harun-Or-Rosid", A], ["Sujan Chandra Paul FCA", A],
      ["Mohammad Rakibul Islam", A], ["Dr. Mallika Saha", A], ["Md. Asiqur Rahman", S], ["Shahadat Hossain", S]
    ],
    FIN: [
      ["Md. Ibrahim Molla", A, 1], ["Morioum Hasna", S], ["Nusrat Jahan Benozir", S],
      ["Papi Halder", S, 1], ["Rabeya Sultana Lata", S, 1], ["Shoilee Sumiyaa", S, 1], ["Md. Saiful Islam", S, 1]
    ],
    ECO: [
      ["Jyotirmay Biswas", A], ["Dr. Apurba Roy", A], ["Sudipa Basu", A],
      ["Rejoana Islam", A, 1], ["Md. Tanvir Ahmed", A, 1], ["Refat Ferdous", A, 1],
      ["Nahida Sulltana", S], ["Marzia Nomi", S], ["Mamunur Rahman", S]
    ],
    SOC: [
      ["Dr. Md. Sadequr Rahman", P], ["Dr. Tareq Mahamud Abir", P], ["Dilafroze Khanam", A], ["Sumi Rani Saha", A],
      ["Ashim Kumar Nandi", A], ["Dr. Md. Ohidur Zaman", A], ["Dr. Syed Ashik-E-Elahi", A],
      ["Nahida Sultana", S], ["Ashikuzzaman", S], ["Farjana Afroz", S],
      ["Sadman Shakib Bin Rahaman", L], ["Sumaiya Jahan", L]
    ],
    PAD: [
      ["Dr. Israt Zahan", P], ["Tasnuva Habib Zisan", A], ["Rifat Mahmud", A],
      ["Hosneara Dalia", S], ["Rashed Mosharref", S], ["Marufa Akter", S], ["Md Shirajis Shadik", S],
      ["Tasnia Sumya", S], ["Nusrat Jahan Nipu", S],
      ["Rani Sultana", L], ["Md. Minhajul Abedin", L], ["Md. Masud", L]
    ],
    POL: [
      ["Sushmita Roy", A], ["Md. Masum Sikdar", A], ["Md. Sohel Rana", A], ["Md Mehedi Hasan Shohag", A], ["Md. Al-Amin", A],
      ["Md. Sunbin Islam", S], ["Farhana Akter Tania", S], ["Manira Akhter", S], ["Abu Talha", L]
    ],
    MCJ: [
      ["Sharifa Umma Shirina", S], ["Monira Begum", S], ["Md. Forhad Uddin", S], ["Farhad Uddin", S]
    ],
    SOW: [
      ["Abu Zihad", S], ["Mostakim Mia", L], ["Shraboni Halder", L]
    ],
    ENG: [
      ["Dr Md. Muhasin Uddin", P], ["Mohammad Tanvir Kaisar", A], ["Yasif Ahmad Faysal", A], ["Md. Arif Hosen", A],
      ["Md. Tariqul Huq", A], ["Md. Mijanur Rahman", A], ["Sumona Rani Saha", A],
      ["Khadiza Akhter", S], ["Md. Shafiqul Islam", S], ["Pragga Paromita Bose", S], ["Fahima Yeasmin", S],
      ["Shamolima Shahid Khan", L]
    ],
    BAN: [
      ["Dr. Sharmin Akter", A], ["Sanjoy Kumar Sarker (PhD)", A], ["Mohsina Hossain", A],
      ["Unmesh Roy", S], ["Sultana Naznine", S], ["Mohammad Sakibul Hasan", S], ["Pompa Rani Majumder", S],
      ["Taiabun Nahar", L]
    ],
    PHL: [
      ["Kazi Shoyebur Rahman", A], ["Mitali Ghosh", S], ["Md. Abdullah-All-Mamun", S],
      ["Sahanaj Parvin Rimy", S], ["Abu Salem", S], ["Tumpa Saha", S]
    ],
    HIS: [
      ["Professor Dr. Mohammad Abdul Baten Chowdhury", P], ["Souraiya Akther", S], ["Md. Kabir Hasan", S]
    ],
    LAW: [
      ["Supravat Halder", A], ["Dr. Sarder Kaisar Ahmed", A], ["Md. Sadekur Rahman", A, 1],
      ["Camellia Khan", S], ["Sultana Jahan", S], ["Md. Gajiur Rahman", S], ["Alamgir Hossain", S],
      ["Tahmina Akther Moon", L]
    ]
  };

  /* Tidy up one entry that the website prints with a title in the name field */
  var h = window.BU_TEACHERS.HIS[0];
  h[0] = "Dr. Mohammad Abdul Baten Chowdhury";
})();

window.BU_DESIGNATIONS = [
  "Professor",
  "Associate Professor",
  "Assistant Professor",
  "Lecturer",
  "Professor & Chairman",
  "Associate Professor & Chairman",
  "Assistant Professor & Chairman",
  "Adjunct Faculty",
  "Guest Lecturer"
];
