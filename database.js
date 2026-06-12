import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, query, where, writeBatch, doc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Central Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyAkHto55PJnkWZVV5hZIqu0pFho6XzNi_Y",
  authDomain: "nepalquestionbank.firebaseapp.com",
  projectId: "nepalquestionbank",
  storageBucket: "nepalquestionbank.firebasestorage.app",
  messagingSenderId: "132267605114",
  appId: "1:132267605114:web:7b74cb5663269b0acd0fc3",
  measurementId: "G-S4Z2JB0LVH"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Local Seed Data for Fallback
const localSeedQuestions = [
  // Health Sciences
  { faculty: "nursing", year: 2024, qNum: 1, text: "Define nursing process. Explain the steps of nursing process in detail.", marks: "10 marks" },
  { faculty: "nursing", year: 2024, qNum: 2, text: "What is infection control? Describe the methods of sterilization and disinfection.", marks: "10 marks" },
  { faculty: "nursing", year: 2024, qNum: 3, text: "Explain vital signs and their normal ranges. How do you measure blood pressure?", marks: "7 marks" },
  { faculty: "nursing", year: 2024, qNum: 4, text: "Write short notes on: (a) Bed making (b) Personal hygiene (c) Body mechanics", marks: "5 marks" },
  { faculty: "nursing", year: 2023, qNum: 1, text: "Describe the concept of health and disease. Explain the levels of prevention.", marks: "10 marks" },
  { faculty: "nursing", year: 2023, qNum: 2, text: "What is therapeutic communication? Explain its techniques with examples.", marks: "10 marks" },
  { faculty: "nursing", year: 2023, qNum: 3, text: "Define medication administration. Write the principles of safe drug administration.", marks: "7 marks" },
  { faculty: "nursing", year: 2022, qNum: 1, text: "Explain Maslow's hierarchy of needs and its application in nursing care.", marks: "10 marks" },
  { faculty: "nursing", year: 2022, qNum: 2, text: "What is documentation in nursing? Describe the importance and types of nursing records.", marks: "10 marks" },

  { faculty: "medicine", year: 2024, qNum: 1, text: "Describe the pathophysiology, clinical features, and management of Acute Coronary Syndrome.", marks: "10 marks" },
  { faculty: "medicine", year: 2024, qNum: 2, text: "What is tuberculosis? Outline the National Tuberculosis Program (NTP) guidelines in Nepal.", marks: "10 marks" },
  { faculty: "medicine", year: 2024, qNum: 3, text: "Write short notes on: (a) Typhoid fever diagnosis (b) Cold chain management (c) Oral Rehydration Therapy", marks: "5 marks" },
  { faculty: "medicine", year: 2023, qNum: 1, text: "Explain the diagnosis, grading, and management of Hypertension.", marks: "10 marks" },
  { faculty: "medicine", year: 2023, qNum: 2, text: "Detail the clinical signs, diagnosis, and treatment of Type 2 Diabetes Mellitus.", marks: "10 marks" },

  { faculty: "pharmacy", year: 2024, qNum: 1, text: "Define dosage forms. Classify them and explain the formulation of parenteral preparations.", marks: "10 marks" },
  { faculty: "pharmacy", year: 2024, qNum: 2, text: "Explain the mechanisms of drug absorption across biological membranes.", marks: "10 marks" },
  { faculty: "pharmacy", year: 2023, qNum: 1, text: "Discuss the principles of drug-drug interactions with clinical examples.", marks: "10 marks" },
  { faculty: "pharmacy", year: 2023, qNum: 2, text: "What is pharmacognosy? Describe the cultivation, collection, and processing of Senna leaves.", marks: "10 marks" },

  { faculty: "midwifery", year: 2024, qNum: 1, text: "Describe the physiological changes that occur during the first stage of labour.", marks: "10 marks" },
  { faculty: "midwifery", year: 2024, qNum: 2, text: "What is antenatal care? Outline the schedule and goals of antenatal visits.", marks: "10 marks" },
  { faculty: "midwifery", year: 2023, qNum: 1, text: "Explain the steps of active management of third stage of labour (AMTSL).", marks: "10 marks" },
  { faculty: "midwifery", year: 2023, qNum: 2, text: "Describe the steps of neonatal resuscitation in a depressed newborn.", marks: "10 marks" },

  { faculty: "lab", year: 2024, qNum: 1, text: "Explain the principle and procedure of Gram staining. Detail its clinical significance.", marks: "10 marks" },
  { faculty: "lab", year: 2024, qNum: 2, text: "Detail the estimation method, principles, and clinical significance of blood glucose.", marks: "10 marks" },
  { faculty: "lab", year: 2023, qNum: 1, text: "Define anemia. Classify it morphologically and explain the laboratory investigations.", marks: "10 marks" },
  { faculty: "lab", year: 2023, qNum: 2, text: "Write short notes on: (a) Autoclave validation (b) CSF chemical analysis", marks: "5 marks" },

  { faculty: "dental", year: 2024, qNum: 1, text: "Describe the etiology, pathology, and management of Dental Caries.", marks: "10 marks" },
  { faculty: "dental", year: 2024, qNum: 2, text: "Explain the steps in root canal treatment (RCT) of a permanent maxillary molar.", marks: "10 marks" },
  { faculty: "dental", year: 2023, qNum: 1, text: "Classify periodontal diseases. Explain the pathogenesis of Chronic Periodontitis.", marks: "10 marks" },

  // Engineering
  { faculty: "computer", year: 2024, qNum: 1, text: "Define a Binary Search Tree (BST). Explain insertion, deletion, and traversal algorithms.", marks: "10 marks" },
  { faculty: "computer", year: 2024, qNum: 2, text: "What is Normalization? Explain 1NF, 2NF, 3NF, and BCNF with suitable examples.", marks: "10 marks" },
  { faculty: "computer", year: 2024, qNum: 3, text: "Explain OSI reference model. Contrast it with the TCP/IP protocol suite.", marks: "8 marks" },
  { faculty: "computer", year: 2023, qNum: 1, text: "Explain object-oriented programming concepts: Polymorphism, Inheritance, and Encapsulation.", marks: "10 marks" },
  { faculty: "computer", year: 2023, qNum: 2, text: "Discuss CPU scheduling algorithms. Explain Round Robin and SRTF with scheduling criteria.", marks: "10 marks" },

  { faculty: "electrical", year: 2024, qNum: 1, text: "State and prove Norton's theorem. Solve a network containing both dependent and independent sources.", marks: "10 marks" },
  { faculty: "electrical", year: 2024, qNum: 2, text: "Derive the emf equation of a single-phase transformer. Explain open-circuit tests.", marks: "10 marks" },
  { faculty: "electrical", year: 2023, qNum: 1, text: "Describe the working principle, construction, and torque equation of a 3-phase induction motor.", marks: "10 marks" },

  { faculty: "civil", year: 2024, qNum: 1, text: "Define concrete workability. Explain slump test and compaction factor test.", marks: "10 marks" },
  { faculty: "civil", year: 2024, qNum: 2, text: "Explain the method of traversing in surveying. Discuss balancing of traverse.", marks: "10 marks" },
  { faculty: "civil", year: 2023, qNum: 1, text: "Describe structural analysis methods. Differentiate between force and displacement methods.", marks: "10 marks" },

  { faculty: "mechanical", year: 2024, qNum: 1, text: "State the second law of thermodynamics. Define entropy and show that it is a property.", marks: "10 marks" },
  { faculty: "mechanical", year: 2024, qNum: 2, text: "Explain the four-stroke Otto cycle with P-V and T-S diagrams. Derive thermal efficiency.", marks: "10 marks" },
  { faculty: "mechanical", year: 2023, qNum: 1, text: "Classify fluid flows. Derive Bernoulli's equation from Euler's equation.", marks: "10 marks" },

  // Management
  { faculty: "bbs", year: 2024, qNum: 1, text: "Define Management. Explain the functions of management in a modern organization.", marks: "10 marks" },
  { faculty: "bbs", year: 2024, qNum: 2, text: "What is microeconomics? Explain the law of demand and factors shifting the demand curve.", marks: "10 marks" },
  { faculty: "bbs", year: 2023, qNum: 1, text: "Explain the barriers to effective business communication. How do we overcome them?", marks: "10 marks" },
  { faculty: "bbs", year: 2023, qNum: 2, text: "Define marketing mix. Explain the 4Ps of marketing with Nepalese context.", marks: "10 marks" },

  { faculty: "accountancy", year: 2024, qNum: 1, text: "Explain the double-entry accounting system and accounting cycle.", marks: "10 marks" },
  { faculty: "accountancy", year: 2024, qNum: 2, text: "Prepare a Trial Balance, Income Statement, and Balance Sheet with adjusting entries.", marks: "15 marks" },
  { faculty: "accountancy", year: 2023, qNum: 1, text: "What is cost accounting? Differentiate between cost accounting and financial accounting.", marks: "10 marks" },

  { faculty: "business", year: 2024, qNum: 1, text: "Define entrepreneurship. Discuss the role of entrepreneurship in Nepalese economic development.", marks: "10 marks" },
  { faculty: "business", year: 2024, qNum: 2, text: "Explain corporate social responsibility (CSR) and its impact on business strategy.", marks: "10 marks" },
  { faculty: "business", year: 2023, qNum: 1, text: "Define globalization. Explain the challenges faced by Nepalese businesses in global markets.", marks: "10 marks" },

  // Agriculture & Forestry
  { faculty: "agriculture", year: 2024, qNum: 1, text: "Explain the concepts and importance of organic farming in Nepalese agriculture.", marks: "10 marks" },
  { faculty: "agriculture", year: 2024, qNum: 2, text: "What is soil fertility? Discuss methods to improve soil organic matter content.", marks: "10 marks" },
  { faculty: "agriculture", year: 2023, qNum: 1, text: "Describe major plant diseases of rice in Nepal and their integrated management.", marks: "10 marks" },

  { faculty: "forestry", year: 2024, qNum: 1, text: "Define silviculture. Discuss the silviculture systems suitable for Sal forest management.", marks: "10 marks" },
  { faculty: "forestry", year: 2024, qNum: 2, text: "Explain the role of community forestry in rural livelihood improvement in Nepal.", marks: "10 marks" },
  { faculty: "forestry", year: 2023, qNum: 1, text: "Define forest mensuration. Explain the methods of measuring tree volume and height.", marks: "10 marks" }
];

// Helper to get questions from Firestore, falling back to LocalStorage, then Local Seed Data
export async function getQuestions(faculty) {
  try {
    const q = query(collection(db, "questions"), where("faculty", "==", faculty));
    const querySnapshot = await getDocs(q);
    const dbQuestions = [];
    querySnapshot.forEach((doc) => {
      dbQuestions.push({ id: doc.id, ...doc.data() });
    });

    // Merge with LocalStorage questions (for local uploads before Firestore seeding)
    const localUploads = JSON.parse(localStorage.getItem("uploaded_questions") || "[]");
    const filteredLocalUploads = localUploads.filter(q => q.faculty === faculty);

    if (dbQuestions.length > 0) {
      // Return Firestore + local uploads
      const combined = [...dbQuestions, ...filteredLocalUploads];
      return combined.sort((a, b) => b.year - a.year || a.qNum - b.qNum);
    }
  } catch (error) {
    console.warn("Firestore fetch failed, using local fallback:", error);
  }

  // Fallback to local hardcoded database
  const localFiltered = localSeedQuestions.filter(q => q.faculty === faculty);
  const localUploads = JSON.parse(localStorage.getItem("uploaded_questions") || "[]");
  const filteredLocalUploads = localUploads.filter(q => q.faculty === faculty);

  const combined = [...localFiltered, ...filteredLocalUploads];
  return combined.sort((a, b) => b.year - a.year || a.qNum - b.qNum);
}

// Add a question
export async function addQuestion(question) {
  // Validate fields
  if (!question.faculty || !question.year || !question.qNum || !question.text || !question.marks) {
    throw new Error("All fields must be filled out.");
  }
  
  try {
    // Try to write to Firestore
    const docRef = await addDoc(collection(db, "questions"), {
      faculty: question.faculty,
      year: parseInt(question.year),
      qNum: parseInt(question.qNum),
      text: question.text,
      marks: question.marks.includes("marks") ? question.marks : question.marks + " marks",
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.warn("Could not write to Firestore. Saving locally to LocalStorage.", error);
    
    // Save locally
    const localUploads = JSON.parse(localStorage.getItem("uploaded_questions") || "[]");
    const newLocalQ = {
      id: "local_" + Date.now(),
      faculty: question.faculty,
      year: parseInt(question.year),
      qNum: parseInt(question.qNum),
      text: question.text,
      marks: question.marks.includes("marks") ? question.marks : question.marks + " marks",
      createdAt: new Date().toISOString()
    };
    localUploads.push(newLocalQ);
    localStorage.setItem("uploaded_questions", JSON.stringify(localUploads));
    return { success: true, id: newLocalQ.id, local: true };
  }
}

// Seed Database Function
export async function seedDatabase() {
  let count = 0;
  try {
    // Check if Firestore already has questions to prevent duplicates
    const snapshot = await getDocs(collection(db, "questions"));
    if (!snapshot.empty) {
      return { success: true, count: 0, msg: "Database already contains questions." };
    }

    // Write batch for speed
    // Firestore batch is limited to 500 writes, we have around 60 questions, so it is perfect.
    for (const q of localSeedQuestions) {
      await addDoc(collection(db, "questions"), {
        ...q,
        createdAt: new Date().toISOString()
      });
      count++;
    }
    return { success: true, count, msg: `Successfully seeded ${count} questions to Firestore!` };
  } catch (error) {
    console.error("Failed to seed Firestore database:", error);
    throw error;
  }
}

export { app, auth, db };
