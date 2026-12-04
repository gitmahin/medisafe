import { Medicine } from "@/src/types/medicine";

export const MEDICINES: Medicine[] = [
  {
    id: "amoxicillin-clavulanate-625",
    atcCode: "J01CR02",
    primaryBrand: "Augmentin",
    brandNames: ["Augmentin", "Clamoxyl", "Amoxyclav", "Co-Amoxiclav"],
    genericName: "Amoxicillin / Clavulanate Potassium",
    activeIngredients: [
      { name: "Amoxicillin trihydrate", strength: "500 mg" },
      { name: "Clavulanate potassium", strength: "125 mg" },
    ],
    primaryStrength: "500 mg / 125 mg",
    manufacturer: {
      name: "GlaxoSmithKline",
      country: "United Kingdom",
      gmpStatus: "WHO-GMP & EMA Certified",
    },
    therapeuticClass: "Beta-Lactam Antibiotic",
    dosageForm: "Film-coated tablet",
    routeOfAdministration: "Oral",
    prescriptionStatus: "Rx Only",
    pregnancyCategory: "Category B",
    regulatoryApprovals: ["FDA", "EMA", "WHO EML", "MHRA", "TGA"],
    regionsAvailable: ["North America", "Europe", "South Asia", "Middle East", "Asia-Pacific"],
    whyPrescribed:
      "Prescribed to treat bacterial infections caused by beta-lactamase-producing organisms that are resistant to amoxicillin alone.",
    treatedConditions: [
      "Community-acquired pneumonia",
      "Acute bacterial sinusitis",
      "Acute otitis media",
      "Complicated urinary tract infections",
      "Skin and soft tissue infections",
    ],
    suitableCandidates:
      "Adults and adolescents weighing 40 kg or more with confirmed or strongly suspected bacterial infections who have no penicillin hypersensitivity.",
    avoidOrCaution:
      "Patients with prior penicillin or cephalosporin anaphylaxis, or a history of amoxicillin-clavulanate-associated cholestatic jaundice or hepatic dysfunction.",
    sideEffects: {
      common: [
        "Mild gastrointestinal upset or nausea",
        "Loose stools or antibiotic-associated diarrhea",
        "Oral or vaginal candidiasis (thrush)",
      ],
      serious: [
        "Immediate hypersensitivity / anaphylaxis",
        "Clostridioides difficile-associated colitis",
        "Cholestatic hepatitis or transient liver enzyme elevation",
        "Severe cutaneous adverse reactions (Stevens-Johnson syndrome)",
      ],
    },
    contraindications: [
      "Known hypersensitivity to penicillins, cephalosporins, or clavulanic acid",
      "Previous history of cholestatic jaundice or hepatic impairment linked to co-amoxiclav",
    ],
    precautions: [
      "Take at the start of a meal to enhance clavulanate absorption and reduce stomach upset",
      "Complete the full prescribed course even if symptoms resolve early",
      "Monitor liver function in prolonged therapy exceeding 14 days",
    ],
    drugInteractions: [
      {
        drug: "Warfarin",
        severity: "Major",
        mechanism: "Gut flora suppression reduces vitamin K synthesis, potentiating anticoagulant effect.",
        clinicalAdvice: "Monitor INR closely during and immediately after antibiotic therapy.",
      },
      {
        drug: "Methotrexate",
        severity: "Moderate",
        mechanism: "Penicillins compete with renal tubular secretion, reducing methotrexate clearance.",
        clinicalAdvice: "Observe for signs of methotrexate toxicity and monitor serum levels if high-dose.",
      },
      {
        drug: "Allopurinol",
        severity: "Minor",
        mechanism: "Concurrent administration increases the incidence of non-allergic skin rash.",
        clinicalAdvice: "Differentiate benign ampicillin-type rash from true urticarial allergy.",
      },
    ],
    potentialHarmReasons: [
      "In patients with penicillin allergy, beta-lactam cross-reactivity can trigger rapid airway edema or anaphylactic shock.",
      "In patients with pre-existing severe hepatic impairment, clavulanic acid metabolism can worsen biliary stasis.",
      "Unnecessary use for viral infections increases antimicrobial resistance and C. difficile risk.",
    ],
    dosageAdministration: {
      adult: "One 500 mg / 125 mg tablet every 8 to 12 hours depending on infection severity, taken at the start of a meal.",
      pediatric: "Weight-based oral suspension (25–45 mg/kg/day of amoxicillin component in divided doses) for children under 40 kg.",
      renalAdjustment: "Avoid 875 mg dose if CrCl < 30 mL/min; extend interval to every 12–24 hours for CrCl 10–30 mL/min.",
      referenceSource: "WHO Essential Medicines Formulary & FDA DailyMed Monograph (2025 Rev.)",
    },
    genericAlternatives: [
      { name: "Co-Amoxiclav 625", manufacturer: "Sandoz", region: "Europe", strength: "500 mg / 125 mg" },
      { name: "Moxclav 625", manufacturer: "Sun Pharma", region: "South Asia", strength: "500 mg / 125 mg" },
      { name: "Amoxicillin/Clavulanate USP", manufacturer: "Teva", region: "North America", strength: "500 mg / 125 mg" },
    ],
    plainLanguageSummary: {
      whyPrescribed:
        "This medicine combines two active ingredients: amoxicillin kills infection-causing bacteria, while clavulanate protects amoxicillin from being broken down by resistant bacteria.",
      commonSideEffects:
        "Stomach discomfort, mild nausea, or loose stools are the most frequent effects. Taking each dose right before a meal usually helps.",
      whoShouldAvoid:
        "Anyone who has ever had an allergic reaction (hives, swelling, breathing trouble) to penicillin or related antibiotics, or anyone who previously developed liver yellowing from this combination.",
      keyPrecautions:
        "Finish every tablet in the prescribed course so the bacteria do not return stronger. Contact a clinician immediately if you notice dark urine, yellowing eyes, or severe watery diarrhea.",
      questionsForDoctor: [
        "Should I take probiotics or space them apart from this antibiotic?",
        "Does this interact with my blood thinner or daily medications?",
        "How many days should pass before I notice clear improvement?",
      ],
    },
    safetyTriggers: {
      allergies: ["Penicillin", "Amoxicillin", "Beta-lactams", "Cephalosporins"],
      conditions: ["Liver disease", "Severe kidney impairment", "Mononucleosis"],
      minAge: 12,
      pregnancyRisk: "Safe with monitoring",
    },
    localStockStatus: "In stock nearby",
    lastVerified: "2026-11-18",
    packagingSignature: {
      stripColor: "Silver foil with teal imprint",
      imprintCode: "AC 625",
      barcode: "5012345006251",
    },
  },
  {
    id: "metformin-hcl-500",
    atcCode: "A10BA02",
    primaryBrand: "Glucophage",
    brandNames: ["Glucophage", "Diabex", "Fortamet", "Comet"],
    genericName: "Metformin Hydrochloride",
    activeIngredients: [{ name: "Metformin hydrochloride", strength: "500 mg" }],
    primaryStrength: "500 mg",
    manufacturer: {
      name: "Merck Healthcare KGaA",
      country: "Germany",
      gmpStatus: "EMA & FDA Inspected",
    },
    therapeuticClass: "Biguanide Antidiabetic",
    dosageForm: "Film-coated tablet",
    routeOfAdministration: "Oral",
    prescriptionStatus: "Rx Only",
    pregnancyCategory: "Category B",
    regulatoryApprovals: ["FDA", "EMA", "WHO EML", "PMDA", "TGA", "MHRA"],
    regionsAvailable: ["North America", "Europe", "South Asia", "East Asia", "Middle East", "Latin America"],
    whyPrescribed:
      "First-line therapy for type 2 diabetes mellitus to lower fasting and post-meal blood glucose without causing hypoglycemia when used alone.",
    treatedConditions: [
      "Type 2 diabetes mellitus",
      "Prediabetes (high-risk metabolic syndrome)",
      "Polycystic ovary syndrome (insulin resistance, off-label)",
    ],
    suitableCandidates:
      "Adults and children aged 10 years and older with type 2 diabetes who have adequate renal function (eGFR ≥ 45 mL/min/1.73m²).",
    avoidOrCaution:
      "Patients with severe kidney dysfunction (eGFR < 30 mL/min/1.73m²), acute metabolic acidosis, severe dehydration, or planned iodinated contrast imaging.",
    sideEffects: {
      common: [
        "Transient nausea or metallic taste",
        "Abdominal bloating or loose stools during initial weeks",
        "Gradual vitamin B12 reduction over long-term therapy",
      ],
      serious: [
        "Metformin-associated lactic acidosis (rare, high-mortality emergency)",
        "Severe vitamin B12 deficiency neuropathy with prolonged multi-year use",
      ],
    },
    contraindications: [
      "eGFR below 30 mL/min/1.73m²",
      "Acute or chronic metabolic acidosis, including diabetic ketoacidosis",
      "Acute decompensated heart failure or severe sepsis with hypoperfusion",
    ],
    precautions: [
      "Temporarily hold before and for 48 hours after iodinated contrast CT procedures if eGFR is 30–60",
      "Limit heavy alcohol intake, which impairs hepatic lactate clearance",
      "Check annual serum vitamin B12 levels during continuous therapy",
    ],
    drugInteractions: [
      {
        drug: "Iodinated Contrast Media",
        severity: "Major",
        mechanism: "Contrast-induced nephropathy can acutely halt renal metformin clearance, precipitating lactic acidosis.",
        clinicalAdvice: "Suspend metformin at or before imaging and re-evaluate eGFR at 48 hours.",
      },
      {
        drug: "Cimetidine / Dolutegravir",
        severity: "Moderate",
        mechanism: "OCT2/MATE renal transporter inhibition raises systemic metformin exposure.",
        clinicalAdvice: "Monitor glycemic control and limit maximum daily metformin dose.",
      },
      {
        drug: "Furosemide",
        severity: "Minor",
        mechanism: "Loop diuretics can slightly increase plasma metformin concentration and dehydration risk.",
        clinicalAdvice: "Maintain hydration and monitor renal function periodically.",
      },
    ],
    potentialHarmReasons: [
      "Because metformin is cleared unchanged by the kidneys, reduced filtration causes drug accumulation and rare lactic acid buildup.",
      "Excessive alcohol combined with metformin inhibits liver gluconeogenesis and elevates lactic acidosis risk.",
    ],
    dosageAdministration: {
      adult: "Start at 500 mg once or twice daily with meals; titrate slowly by 500 mg weekly up to 2000 mg/day.",
      pediatric: "Ages 10–16: initiate 500 mg twice daily with meals; maximum 2000 mg/day.",
      renalAdjustment: "Do not initiate if eGFR 30–45 mL/min/1.73m²; contraindicated if eGFR < 30.",
      referenceSource: "ADA Standards of Care & EMA Summary of Product Characteristics",
    },
    genericAlternatives: [
      { name: "Metformin Teva 500", manufacturer: "Teva", region: "Global", strength: "500 mg" },
      { name: "Glycomet 500", manufacturer: "USV", region: "South Asia", strength: "500 mg" },
      { name: "Metformin HCl Arrow", manufacturer: "Arrow Generics", region: "Europe", strength: "500 mg" },
    ],
    plainLanguageSummary: {
      whyPrescribed:
        "Metformin helps your body respond better to its own insulin and prevents your liver from releasing excess sugar into the bloodstream.",
      commonSideEffects:
        "Mild stomach upset or loose stools are common in the first two weeks. Taking it with dinner and starting at a low dose helps your stomach adjust.",
      whoShouldAvoid:
        "People with severely reduced kidney function, untreated severe infections, or heavy alcohol use should avoid metformin unless explicitly cleared by a specialist.",
      keyPrecautions:
        "Always tell radiology staff you take metformin before any scan requiring contrast dye, as you may need to pause it for 48 hours.",
      questionsForDoctor: [
        "What is my latest eGFR kidney number, and is my dose safe for it?",
        "Should I switch to extended-release if stomach upset persists?",
        "When should we check my vitamin B12 level?",
      ],
    },
    safetyTriggers: {
      allergies: ["Metformin"],
      conditions: ["Severe kidney impairment", "Metabolic acidosis", "Heart failure", "Liver disease"],
      minAge: 10,
      pregnancyRisk: "Safe with monitoring",
    },
    localStockStatus: "In stock nearby",
    lastVerified: "2026-11-22",
    packagingSignature: {
      stripColor: "White blister with slate print",
      imprintCode: "500 / M",
      barcode: "4054839005009",
    },
  },
  {
    id: "atorvastatin-20",
    atcCode: "C10AA05",
    primaryBrand: "Lipitor",
    brandNames: ["Lipitor", "Atorva", "Torvast", "Sortis"],
    genericName: "Atorvastatin Calcium",
    activeIngredients: [{ name: "Atorvastatin calcium trihydrate", strength: "20 mg" }],
    primaryStrength: "20 mg",
    manufacturer: {
      name: "Pfizer Manufacturing",
      country: "United States",
      gmpStatus: "FDA & EMA Certified",
    },
    therapeuticClass: "HMG-CoA Reductase Inhibitor (Statin)",
    dosageForm: "Film-coated tablet",
    routeOfAdministration: "Oral",
    prescriptionStatus: "Rx Only",
    pregnancyCategory: "Category X",
    regulatoryApprovals: ["FDA", "EMA", "WHO EML", "PMDA", "TGA", "MHRA"],
    regionsAvailable: ["North America", "Europe", "South Asia", "East Asia", "Middle East"],
    whyPrescribed:
      "Lowers LDL cholesterol and triglycerides to reduce risk of myocardial infarction, ischemic stroke, and cardiovascular mortality.",
    treatedConditions: [
      "Primary hypercholesterolemia",
      "Mixed dyslipidemia",
      "Primary and secondary atherosclerotic cardiovascular prevention",
    ],
    suitableCandidates:
      "Adults with elevated LDL-C, established cardiovascular disease, or elevated 10-year atherosclerotic risk score.",
    avoidOrCaution:
      "Pregnant or breastfeeding individuals, patients with active unexplained liver transaminase elevation, or concurrent strong CYP3A4 inhibitors.",
    sideEffects: {
      common: [
        "Mild myalgia (muscle ache or stiffness)",
        "Nasopharyngitis or mild headache",
        "Mild digestive discomfort",
      ],
      serious: [
        "Rhabdomyolysis with acute kidney injury (rare)",
        "Immune-mediated necrotizing myopathy",
        "Persistent hepatic transaminase elevation (>3x ULN)",
      ],
    },
    contraindications: [
      "Active liver disease or unexplained persistent transaminase elevation",
      "Pregnancy and lactation",
      "Hypersensitivity to atorvastatin",
    ],
    precautions: [
      "Avoid large quantities (>1.2 L/day) of grapefruit juice which inhibits CYP3A4 metabolism",
      "Report unexplained muscle tenderness, weakness, or dark tea-colored urine promptly",
      "Check baseline liver enzymes before initiation",
    ],
    drugInteractions: [
      {
        drug: "Clarithromycin",
        severity: "Major",
        mechanism: "Strong CYP3A4 inhibition markedly increases plasma atorvastatin concentration and myopathy risk.",
        clinicalAdvice: "Temporarily pause atorvastatin or limit dose to ≤20 mg during macrolide course.",
      },
      {
        drug: "Cyclosporine",
        severity: "Major",
        mechanism: "OATP1B1 and CYP3A4 inhibition leads to multi-fold elevation in statin exposure.",
        clinicalAdvice: "Avoid combination or switch to a non-CYP3A4 statin such as pravastatin.",
      },
      {
        drug: "Warfarin",
        severity: "Minor",
        mechanism: "Slight alteration in prothrombin time during initial co-administration.",
        clinicalAdvice: "Check INR when starting or changing atorvastatin dose.",
      },
    ],
    potentialHarmReasons: [
      "Cholesterol synthesis is vital for fetal neural and steroid development; statins are contraindicated in pregnancy.",
      "Drug interactions that block liver breakdown raise blood statin levels, risking muscle fiber breakdown (rhabdomyolysis).",
    ],
    dosageAdministration: {
      adult: "10–20 mg once daily at any time of day, with or without food; range 10–80 mg daily.",
      pediatric: "Ages 10–17 (heterozygous familial hypercholesterolemia): 10 mg once daily, max 20 mg/day.",
      renalAdjustment: "No renal dose adjustment required (cleared primarily hepatically).",
      referenceSource: "ACC/AHA Cholesterol Guideline & FDA Label Monograph",
    },
    genericAlternatives: [
      { name: "Atorvastatin Accord 20", manufacturer: "Accord Healthcare", region: "Europe", strength: "20 mg" },
      { name: "Atorva 20", manufacturer: "Zydus Lifesciences", region: "South Asia", strength: "20 mg" },
      { name: "Atorvastatin Mylan", manufacturer: "Viatris", region: "North America", strength: "20 mg" },
    ],
    plainLanguageSummary: {
      whyPrescribed:
        "Atorvastatin slows down cholesterol production in the liver so fatty plaques are less likely to narrow your heart and brain arteries.",
      commonSideEffects:
        "Most people tolerate it well; occasional mild muscle soreness or headache can occur in the first month.",
      whoShouldAvoid:
        "Do not take during pregnancy or while breastfeeding. People with active liver inflammation should also avoid it.",
      keyPrecautions:
        "Skip heavy grapefruit juice intake and tell your doctor immediately if you experience unusual deep muscle pain accompanied by dark urine.",
      questionsForDoctor: [
        "What target LDL number are we aiming for after 3 months?",
        "Does my antibiotic or blood pressure medicine interact with atorvastatin?",
      ],
    },
    safetyTriggers: {
      allergies: ["Atorvastatin", "Statins"],
      conditions: ["Liver disease", "Pregnancy"],
      minAge: 10,
      pregnancyRisk: "Contraindicated",
    },
    localStockStatus: "In stock nearby",
    lastVerified: "2026-11-20",
    packagingSignature: {
      stripColor: "Matte white aluminum blister",
      imprintCode: "PD 156",
      barcode: "0300710156202",
    },
  },
  {
    id: "apixaban-5",
    atcCode: "B01AF02",
    primaryBrand: "Eliquis",
    brandNames: ["Eliquis", "Apigat", "Eliq"],
    genericName: "Apixaban",
    activeIngredients: [{ name: "Apixaban", strength: "5 mg" }],
    primaryStrength: "5 mg",
    manufacturer: {
      name: "Bristol-Myers Squibb / Pfizer",
      country: "United States",
      gmpStatus: "FDA, EMA & PMDA Certified",
    },
    therapeuticClass: "Direct Factor Xa Inhibitor (Anticoagulant)",
    dosageForm: "Film-coated tablet",
    routeOfAdministration: "Oral",
    prescriptionStatus: "Rx Only",
    pregnancyCategory: "Category B",
    regulatoryApprovals: ["FDA", "EMA", "PMDA", "TGA", "MHRA"],
    regionsAvailable: ["North America", "Europe", "East Asia", "Middle East", "South Asia"],
    whyPrescribed:
      "Prevents dangerous blood clots and stroke in patients with nonvalvular atrial fibrillation, deep vein thrombosis, or pulmonary embolism.",
    treatedConditions: [
      "Nonvalvular atrial fibrillation (stroke prevention)",
      "Deep vein thrombosis (DVT)",
      "Pulmonary embolism (PE)",
      "Post-hip/knee arthroplasty clot prophylaxis",
    ],
    suitableCandidates:
      "Adults requiring predictable oral anticoagulation without routine INR blood monitoring.",
    avoidOrCaution:
      "Patients with active pathological bleeding, mechanical prosthetic heart valves, severe hepatic disease with coagulopathy, or triple-positive antiphospholipid syndrome.",
    sideEffects: {
      common: [
        "Easy bruising or minor nosebleeds",
        "Prolonged bleeding from minor cuts or gums",
      ],
      serious: [
        "Major gastrointestinal or intracranial hemorrhage",
        "Spinal/epidural hematoma during neuraxial anesthesia",
      ],
    },
    contraindications: [
      "Clinically significant active bleeding",
      "Severe hepatic impairment associated with coagulopathy",
      "Mechanical prosthetic heart valves",
    ],
    precautions: [
      "Never stop taking abruptly without physician guidance—increases rebound stroke risk",
      "Inform surgeons and dentists prior to any invasive procedure",
      "Avoid routine OTC NSAIDs (ibuprofen, naproxen) unless specifically approved",
    ],
    drugInteractions: [
      {
        drug: "Ibuprofen / Naproxen (NSAIDs)",
        severity: "Major",
        mechanism: "Dual inhibition of platelet aggregation and Factor Xa sharply increases GI and systemic bleed risk.",
        clinicalAdvice: "Use acetaminophen for routine pain relief if cleared by clinician.",
      },
      {
        drug: "Ketoconazole / Ritonavir",
        severity: "Major",
        mechanism: "Combined strong CYP3A4 and P-gp inhibition doubles apixaban exposure.",
        clinicalAdvice: "Reduce dose by 50% or avoid concurrent administration.",
      },
      {
        drug: "Rifampin / Carbamazepine",
        severity: "Major",
        mechanism: "Strong CYP3A4/P-gp induction halves blood levels, risking treatment failure and clot formation.",
        clinicalAdvice: "Avoid combination.",
      },
    ],
    potentialHarmReasons: [
      "Combining apixaban with aspirin, NSAIDs, or other blood thinners compounds bleeding risk silently.",
      "Abrupt discontinuation leaves patients temporarily hypercoagulable with elevated risk of embolic stroke.",
    ],
    dosageAdministration: {
      adult: "5 mg orally twice daily for atrial fibrillation; reduce to 2.5 mg twice daily if ≥2 of: age ≥80, weight ≤60 kg, serum creatinine ≥1.5 mg/dL.",
      pediatric: "Not routinely approved outside specialized pediatric hematology protocols.",
      renalAdjustment: "Follow 2.5 mg BID reduction criteria when paired with age/weight factors; caution in dialysis.",
      referenceSource: "ESC Atrial Fibrillation Guidelines & FDA Prescribing Information",
    },
    genericAlternatives: [
      { name: "Apixaban Accord", manufacturer: "Accord Healthcare", region: "Europe", strength: "5 mg" },
      { name: "Apigat 5", manufacturer: "Natco Pharma", region: "South Asia", strength: "5 mg" },
    ],
    plainLanguageSummary: {
      whyPrescribed:
        "Apixaban keeps blood from forming unwanted clots inside your heart chambers or leg veins, lowering the risk of stroke or lung clots.",
      commonSideEffects:
        "Small bruises and slightly longer bleeding after shaving or brushing your teeth are expected.",
      whoShouldAvoid:
        "Anyone with active internal bleeding, mechanical heart valves, or severe liver clotting disorders must not use apixaban.",
      keyPrecautions:
        "Do not skip doses or stop suddenly, and avoid over-the-counter ibuprofen or naproxen painkillers without checking with your pharmacist first.",
      questionsForDoctor: [
        "Do my age, weight, or kidney lab results mean I should take 2.5 mg or 5 mg?",
        "How many hours before dental surgery should I pause this medication?",
      ],
    },
    safetyTriggers: {
      allergies: ["Apixaban"],
      conditions: ["Active bleeding", "Liver disease", "Severe kidney impairment"],
      minAge: 18,
      maxAgeCaution: 80,
      pregnancyRisk: "Use only if clearly needed",
    },
    localStockStatus: "Limited stock",
    lastVerified: "2026-11-24",
    packagingSignature: {
      stripColor: "White & amber calendar pack",
      imprintCode: "894 / 5",
      barcode: "0300030894501",
    },
  },
  {
    id: "paracetamol-500",
    atcCode: "N02BE01",
    primaryBrand: "Panadol",
    brandNames: ["Panadol", "Tylenol", "Calpol", "Dolo-500", "Efferalgan"],
    genericName: "Paracetamol (Acetaminophen)",
    activeIngredients: [{ name: "Paracetamol", strength: "500 mg" }],
    primaryStrength: "500 mg",
    manufacturer: {
      name: "Haleon Consumer Healthcare",
      country: "Ireland",
      gmpStatus: "WHO-GMP, FDA & EMA Certified",
    },
    therapeuticClass: "Analgesic & Antipyretic",
    dosageForm: "Film-coated tablet",
    routeOfAdministration: "Oral",
    prescriptionStatus: "OTC",
    pregnancyCategory: "Category B",
    regulatoryApprovals: ["FDA", "EMA", "WHO EML", "PMDA", "TGA", "MHRA"],
    regionsAvailable: ["North America", "Europe", "South Asia", "East Asia", "Middle East", "Africa"],
    whyPrescribed:
      "First-line non-NSAID relief for mild-to-moderate pain and fever reduction across all age groups.",
    treatedConditions: [
      "Fever (pyrexia)",
      "Tension headache and migraine",
      "Osteoarthritis joint pain",
      "Post-operative or dental pain",
    ],
    suitableCandidates:
      "Adults, older adults, and patients with peptic ulcer risk or anticoagulation who need to avoid NSAIDs.",
    avoidOrCaution:
      "Patients with severe hepatocellular insufficiency, chronic heavy alcohol consumption, or unintentional duplication in multi-symptom cold remedies.",
    sideEffects: {
      common: ["Rare at therapeutic doses; mild nausea occasionally reported"],
      serious: [
        "Dose-dependent hepatotoxicity / acute liver failure if exceeding 4,000 mg/24h",
        "Rare severe skin reactions (AGEP, SJS)",
      ],
    },
    contraindications: [
      "Severe active hepatic failure",
      "Known hypersensitivity to paracetamol",
    ],
    precautions: [
      "Check all cold, flu, and prescription pain medicines for hidden acetaminophen to prevent accidental overdose",
      "Limit maximum daily adult intake to 3,000 mg if consuming alcohol regularly or under 50 kg body weight",
    ],
    drugInteractions: [
      {
        drug: "Warfarin",
        severity: "Moderate",
        mechanism: "High sustained doses (>2 g/day for several days) elevate INR via vitamin K epoxide reductase inhibition.",
        clinicalAdvice: "Monitor INR if taking regular daily paracetamol alongside warfarin.",
      },
      {
        drug: "Isoniazid / Alcohol",
        severity: "Major",
        mechanism: "CYP2E1 induction increases formation of toxic NAPQI liver metabolite.",
        clinicalAdvice: "Strictly limit dose to ≤2,000 mg/day or avoid.",
      },
    ],
    potentialHarmReasons: [
      "Overdosing saturates liver glutathione stores, allowing toxic NAPQI metabolites to injure liver cells rapidly.",
      "Many OTC sinus and flu packets silently contain paracetamol, leading to accidental double-dosing.",
    ],
    dosageAdministration: {
      adult: "500–1,000 mg every 4–6 hours as needed; do not exceed 4,000 mg in 24 hours.",
      pediatric: "10–15 mg/kg per dose every 4–6 hours (liquid suspension preferred for children).",
      renalAdjustment: "Extend dosing interval to 6–8 hours in severe renal impairment (CrCl < 10 mL/min).",
      referenceSource: "WHO Model Formulary & BNF Clinical Monograph",
    },
    genericAlternatives: [
      { name: "Paracetamol Zentiva", manufacturer: "Zentiva", region: "Europe", strength: "500 mg" },
      { name: "Crocin 500", manufacturer: "Haleon India", region: "South Asia", strength: "500 mg" },
      { name: "Acetaminophen USP", manufacturer: "Perrigo", region: "North America", strength: "500 mg" },
    ],
    plainLanguageSummary: {
      whyPrescribed:
        "Paracetamol reduces fever and blocks pain signals without irritating the stomach lining the way ibuprofen or aspirin can.",
      commonSideEffects:
        "At standard doses, side effects are very rare.",
      whoShouldAvoid:
        "People with active liver failure or anyone drinking three or more alcoholic beverages daily should consult a doctor before taking it.",
      keyPrecautions:
        "Never exceed 8 tablets (4,000 mg) in 24 hours, and always read labels on flu or sinus syrups so you do not accidentally double your dose.",
      questionsForDoctor: [
        "Does my prescription pain tablet already contain acetaminophen?",
        "What is my safe daily cap given my body weight and liver health?",
      ],
    },
    safetyTriggers: {
      allergies: ["Paracetamol", "Acetaminophen"],
      conditions: ["Liver disease"],
      pregnancyRisk: "Safe with monitoring",
    },
    localStockStatus: "In stock nearby",
    lastVerified: "2026-11-28",
    packagingSignature: {
      stripColor: "White PVC/foil blister",
      imprintCode: "PANADOL",
      barcode: "5000158105004",
    },
  },
  {
    id: "salbutamol-inhaler-100",
    atcCode: "R03AC02",
    primaryBrand: "Ventolin Evohaler",
    brandNames: ["Ventolin", "ProAir", "Asthalin", "Airomir"],
    genericName: "Salbutamol (Albuterol) Sulfate",
    activeIngredients: [{ name: "Salbutamol sulfate", strength: "100 mcg/actuation" }],
    primaryStrength: "100 mcg / puff",
    manufacturer: {
      name: "GlaxoSmithKline",
      country: "Spain",
      gmpStatus: "EMA, FDA & WHO-GMP Certified",
    },
    therapeuticClass: "Short-Acting Beta-2 Agonist (Bronchodilator)",
    dosageForm: "Metered-dose inhaler",
    routeOfAdministration: "Inhalation",
    prescriptionStatus: "Rx Only",
    pregnancyCategory: "Category C",
    regulatoryApprovals: ["FDA", "EMA", "WHO EML", "TGA", "MHRA"],
    regionsAvailable: ["North America", "Europe", "South Asia", "East Asia", "Middle East", "Latin America"],
    whyPrescribed:
      "Provides rapid airway muscle relaxation within 5 minutes for acute bronchospasm, asthma attacks, and exercise-induced wheezing.",
    treatedConditions: [
      "Acute asthma bronchospasm",
      "Chronic obstructive pulmonary disease (rescue relief)",
      "Exercise-induced bronchoconstriction",
    ],
    suitableCandidates:
      "Children and adults needing rapid-acting rescue bronchodilation alongside controller therapy.",
    avoidOrCaution:
      "Patients with severe tachyarrhythmias, uncontrolled hyperthyroidism, or paradoxical bronchospasm after prior use.",
    sideEffects: {
      common: [
        "Fine hand tremor",
        "Mild palpitations or increased heart rate",
        "Throat irritation",
      ],
      serious: [
        "Paradoxical bronchospasm immediately after inhalation",
        "Hypokalemia at high nebulized doses",
        "Severe tachycardia or chest pain in ischemic heart disease",
      ],
    },
    contraindications: [
      "Hypersensitivity to salbutamol or HFA propellant excipients",
      "Threatened premature labor (non-obstetric HFA inhaler forms)",
    ],
    precautions: [
      "Needing rescue puffs more than twice weekly signals poorly controlled asthma—seek controller review",
      "Use a spacer chamber for children or patients with coordination difficulty",
      "Shake canister well before each actuation",
    ],
    drugInteractions: [
      {
        drug: "Propranolol (Non-selective beta-blockers)",
        severity: "Major",
        mechanism: "Beta-2 receptor antagonism blocks bronchodilation and can trigger severe bronchospasm.",
        clinicalAdvice: "Avoid non-selective beta-blockers in asthma; use cardioselective alternatives cautiously if essential.",
      },
      {
        drug: "Loop / Thiazide Diuretics",
        severity: "Moderate",
        mechanism: "Additive intracellular potassium shift increases hypokalemia risk.",
        clinicalAdvice: "Monitor potassium during frequent nebulized rescue use.",
      },
    ],
    potentialHarmReasons: [
      "Over-reliance on rescue inhalers without inhaled steroids masks escalating airway inflammation and increases fatal attack risk.",
      "Non-selective beta-blockers taken simultaneously cancel out the life-saving bronchodilator effect.",
    ],
    dosageAdministration: {
      adult: "1–2 inhalations (100–200 mcg) every 4–6 hours as needed for acute symptoms; 2 puffs 15 min before exercise.",
      pediatric: "1–2 inhalations via spacer as needed; seek urgent medical care if response lasts < 3 hours.",
      renalAdjustment: "No adjustment needed for inhaled therapy.",
      referenceSource: "GINA Global Asthma Strategy (2025) & WHO Essential Medicines",
    },
    genericAlternatives: [
      { name: "Asthalin HFA", manufacturer: "Cipla", region: "South Asia", strength: "100 mcg" },
      { name: "Salamol CFC-Free", manufacturer: "Teva", region: "Europe", strength: "100 mcg" },
      { name: "Albuterol Sulfate HFA", manufacturer: "Perrigo", region: "North America", strength: "90 mcg base" },
    ],
    plainLanguageSummary: {
      whyPrescribed:
        "Ventolin quickly relaxes tight airway muscles during wheezing or shortness of breath so air can flow freely again.",
      commonSideEffects:
        "Mild hand shakiness or a slightly faster heartbeat for 15–30 minutes after puffing is normal and temporary.",
      whoShouldAvoid:
        "Use caution if you have severe heart rhythm disorders or an overactive thyroid.",
      keyPrecautions:
        "This is a rescue inhaler, not a daily preventer. If you finish a canister quickly or use it more than twice a week, ask your doctor about an anti-inflammatory preventer.",
      questionsForDoctor: [
        "Can you check my inhaler and spacer technique?",
        "At what symptom point should I go to urgent care if puffs are not helping?",
      ],
    },
    safetyTriggers: {
      allergies: ["Salbutamol", "Albuterol"],
      conditions: ["Arrhythmia", "Heart disease", "Hyperthyroidism"],
      minAge: 4,
      pregnancyRisk: "Safe with monitoring",
    },
    localStockStatus: "In stock nearby",
    lastVerified: "2026-11-26",
    packagingSignature: {
      stripColor: "Blue actuator with dose counter",
      imprintCode: "GSK 100",
      barcode: "5012345100109",
    },
  },
  {
    id: "omeprazole-20",
    atcCode: "A02BC01",
    primaryBrand: "Losec",
    brandNames: ["Losec", "Prilosec", "Omez", "Mopral"],
    genericName: "Omeprazole",
    activeIngredients: [{ name: "Omeprazole magnesium", strength: "20 mg" }],
    primaryStrength: "20 mg",
    manufacturer: {
      name: "AstraZeneca",
      country: "Sweden",
      gmpStatus: "EMA, FDA & WHO-GMP Certified",
    },
    therapeuticClass: "Proton Pump Inhibitor (PPI)",
    dosageForm: "Gastro-resistant tablet",
    routeOfAdministration: "Oral",
    prescriptionStatus: "OTC",
    pregnancyCategory: "Category C",
    regulatoryApprovals: ["FDA", "EMA", "WHO EML", "PMDA", "TGA", "MHRA"],
    regionsAvailable: ["North America", "Europe", "South Asia", "East Asia", "Middle East"],
    whyPrescribed:
      "Suppresses gastric parietal cell acid secretion to heal peptic ulcers, erosive esophagitis, and gastroesophageal reflux disease.",
    treatedConditions: [
      "Gastroesophageal reflux disease (GERD)",
      "Duodenal and gastric ulcers",
      "Helicobacter pylori eradication (combination therapy)",
      "NSAID-induced ulcer prophylaxis",
    ],
    suitableCandidates:
      "Adults with persistent acid reflux, erosive esophagitis, or high GI bleed risk on chronic NSAID/antiplatelet therapy.",
    avoidOrCaution:
      "Patients taking rilpivirine or clopidogrel (consider pantoprazole alternative), or patients with unexplained weight loss/dysphagia before endoscopic evaluation.",
    sideEffects: {
      common: ["Headache", "Mild abdominal gas or constipation"],
      serious: [
        "Hypomagnesemia and increased hip/wrist fracture risk with multi-year use",
        "Clostridioides difficile infection",
        "Acute interstitial nephritis (rare)",
      ],
    },
    contraindications: [
      "Concurrent administration with rilpivirine-containing HIV regimens",
      "Known hypersensitivity to substituted benzimidazoles",
    ],
    precautions: [
      "Swallow gastro-resistant tablet whole 30–60 minutes before breakfast; do not crush or chew",
      "Use the lowest effective dose for the shortest clinically indicated duration",
    ],
    drugInteractions: [
      {
        drug: "Clopidogrel",
        severity: "Major",
        mechanism: "CYP2C19 inhibition impairs conversion of clopidogrel to its active antiplatelet metabolite.",
        clinicalAdvice: "Switch to pantoprazole or famotidine if gastric protection is needed with clopidogrel.",
      },
      {
        drug: "Methotrexate",
        severity: "Moderate",
        mechanism: "Delayed renal elimination of methotrexate at high oncology doses.",
        clinicalAdvice: "Consider temporary PPI withdrawal during high-dose methotrexate infusions.",
      },
    ],
    potentialHarmReasons: [
      "Long-term unsupervised PPI therapy reduces stomach acid barriers, impairing magnesium, calcium, and B12 absorption.",
      "Blocking CYP2C19 reduces clopidogrel activation, leaving coronary stent patients inadequately protected.",
    ],
    dosageAdministration: {
      adult: "20 mg once daily 30–60 minutes before the first meal for 4–8 weeks.",
      pediatric: "Weight-adjusted 10–20 mg once daily for confirmed erosive esophagitis.",
      renalAdjustment: "No renal adjustment required.",
      referenceSource: "ACG Clinical Guideline for GERD & WHO Essential Medicines",
    },
    genericAlternatives: [
      { name: "Omeprazole Sandoz 20", manufacturer: "Sandoz", region: "Europe", strength: "20 mg" },
      { name: "Omez 20", manufacturer: "Dr. Reddy's", region: "South Asia", strength: "20 mg" },
      { name: "Omeprazole DR", manufacturer: "Dr. Reddy's US", region: "North America", strength: "20 mg" },
    ],
    plainLanguageSummary: {
      whyPrescribed:
        "Omeprazole calms acid pumps in your stomach lining so heartburn settles and irritated esophageal tissue can heal.",
      commonSideEffects:
        "Occasionally causes mild headache or bloating.",
      whoShouldAvoid:
        "People taking clopidogrel (Plavix) or certain HIV medicines should ask for an alternative acid reducer that does not block liver activation.",
      keyPrecautions:
        "Take it 30 minutes before breakfast on an empty stomach for full effect, and avoid taking it continuously for years without periodic medical review.",
      questionsForDoctor: [
        "Should I step down after 4–8 weeks once my heartburn resolves?",
        "Does this interfere with my heart stent medication?",
      ],
    },
    safetyTriggers: {
      allergies: ["Omeprazole", "PPIs"],
      conditions: ["Osteoporosis", "Low magnesium"],
      minAge: 12,
      pregnancyRisk: "Use only if clearly needed",
    },
    localStockStatus: "In stock nearby",
    lastVerified: "2026-11-27",
    packagingSignature: {
      stripColor: "Pink-tinted blister",
      imprintCode: "A/OM 20",
      barcode: "7321839000207",
    },
  },
  {
    id: "losartan-50",
    atcCode: "C09CA01",
    primaryBrand: "Cozaar",
    brandNames: ["Cozaar", "Losacar", "Lorzaar"],
    genericName: "Losartan Potassium",
    activeIngredients: [{ name: "Losartan potassium", strength: "50 mg" }],
    primaryStrength: "50 mg",
    manufacturer: {
      name: "Organon / Merck",
      country: "Netherlands",
      gmpStatus: "FDA, EMA & WHO-GMP Certified",
    },
    therapeuticClass: "Angiotensin II Receptor Blocker (ARB)",
    dosageForm: "Film-coated tablet",
    routeOfAdministration: "Oral",
    prescriptionStatus: "Rx Only",
    pregnancyCategory: "Category D",
    regulatoryApprovals: ["FDA", "EMA", "WHO EML", "PMDA", "TGA", "MHRA"],
    regionsAvailable: ["North America", "Europe", "South Asia", "East Asia", "Middle East"],
    whyPrescribed:
      "Relaxes blood vessels to lower high blood pressure, protect diabetic kidneys from protein loss, and reduce stroke risk.",
    treatedConditions: [
      "Essential hypertension",
      "Diabetic nephropathy in type 2 diabetes",
      "Stroke risk reduction in hypertension with left ventricular hypertrophy",
    ],
    suitableCandidates:
      "Adults with hypertension or diabetic kidney disease, especially those who developed a dry cough on ACE inhibitors.",
    avoidOrCaution:
      "Pregnant individuals (causes fetal renal toxicity), patients with bilateral renal artery stenosis, or patients with hyperkalemia.",
    sideEffects: {
      common: ["Mild dizziness upon standing", "Fatigue", "Nasal congestion"],
      serious: [
        "Hyperkalemia (elevated blood potassium)",
        "Acute renal function decline in volume-depleted patients",
        "Fetal toxicity during 2nd and 3rd trimesters",
      ],
    },
    contraindications: [
      "Pregnancy",
      "Co-administration with aliskiren in patients with diabetes",
      "Hypersensitivity to losartan",
    ],
    precautions: [
      "Monitor serum potassium and creatinine 2–4 weeks after starting or increasing dose",
      "Rise slowly from sitting or lying positions during the first week",
      "Discontinue immediately if pregnancy is detected",
    ],
    drugInteractions: [
      {
        drug: "Spironolactone / Potassium Supplements",
        severity: "Major",
        mechanism: "Additive aldosterone suppression causes dangerous potassium retention.",
        clinicalAdvice: "Monitor serum potassium closely; avoid routine potassium salt substitutes.",
      },
      {
        drug: "Ibuprofen / Naproxen (NSAIDs)",
        severity: "Moderate",
        mechanism: "Blunts antihypertensive effect and reduces afferent renal blood flow.",
        clinicalAdvice: "Avoid chronic NSAID use; monitor blood pressure and creatinine.",
      },
      {
        drug: "Lithium",
        severity: "Major",
        mechanism: "Decreases renal lithium clearance, risking lithium toxicity.",
        clinicalAdvice: "Check serum lithium concentrations frequently.",
      },
    ],
    potentialHarmReasons: [
      "Blocking angiotensin II during pregnancy severely impairs fetal kidney development and amniotic fluid levels.",
      "Combined with potassium-sparing diuretics or NSAIDs, it can trigger dangerous heart-rhythm-altering potassium spikes.",
    ],
    dosageAdministration: {
      adult: "50 mg once daily; range 25–100 mg daily in 1 or 2 divided doses.",
      pediatric: "Ages ≥6 years: 0.7 mg/kg once daily (up to 50 mg).",
      renalAdjustment: "No starting dose change unless volume-depleted; monitor creatinine closely.",
      referenceSource: "ESC/ESH Hypertension Guidelines & FDA DailyMed",
    },
    genericAlternatives: [
      { name: "Losartan Teva 50", manufacturer: "Teva", region: "Global", strength: "50 mg" },
      { name: "Losacar 50", manufacturer: "Zydus", region: "South Asia", strength: "50 mg" },
    ],
    plainLanguageSummary: {
      whyPrescribed:
        "Losartan widens blood vessels so your heart pumps with less pressure and your kidneys stay protected from high-pressure strain.",
      commonSideEffects:
        "Lightheadedness when standing up quickly during the first few days is the most common effect.",
      whoShouldAvoid:
        "Never take losartan during pregnancy or while trying to conceive.",
      keyPrecautions:
        "Avoid potassium-rich salt substitutes and check with your doctor before taking regular ibuprofen, which can strain the kidneys when paired with losartan.",
      questionsForDoctor: [
        "When should we repeat my kidney and potassium blood test?",
        "What blood pressure range should I target at home?",
      ],
    },
    safetyTriggers: {
      allergies: ["Losartan"],
      conditions: ["Pregnancy", "Severe kidney impairment", "High potassium"],
      minAge: 6,
      pregnancyRisk: "Contraindicated",
    },
    localStockStatus: "In stock nearby",
    lastVerified: "2026-11-25",
    packagingSignature: {
      stripColor: "White teardrop blister",
      imprintCode: "MRK 952",
      barcode: "0300060952503",
    },
  },
  {
    id: "azithromycin-500",
    atcCode: "J01FA10",
    primaryBrand: "Zithromax",
    brandNames: ["Zithromax", "Azithral", "Zmax", "Sumamed"],
    genericName: "Azithromycin Dihydrate",
    activeIngredients: [{ name: "Azithromycin dihydrate", strength: "500 mg" }],
    primaryStrength: "500 mg",
    manufacturer: {
      name: "Pfizer",
      country: "Italy",
      gmpStatus: "FDA, EMA & WHO-GMP Certified",
    },
    therapeuticClass: "Macrolide Antibiotic",
    dosageForm: "Film-coated tablet",
    routeOfAdministration: "Oral",
    prescriptionStatus: "Rx Only",
    pregnancyCategory: "Category B",
    regulatoryApprovals: ["FDA", "EMA", "WHO EML", "PMDA", "MHRA"],
    regionsAvailable: ["North America", "Europe", "South Asia", "East Asia", "Middle East"],
    whyPrescribed:
      "Treats atypical respiratory pathogens, community-acquired bacterial infections, and specific sexually transmitted infections with short 3-to-5-day courses.",
    treatedConditions: [
      "Atypical community-acquired pneumonia",
      "Chlamydial cervicitis/urethritis",
      "Acute exacerbations of COPD",
      "Typhoid fever (susceptible strains)",
    ],
    suitableCandidates:
      "Patients needing macrolide coverage for atypical respiratory bacteria or who have true beta-lactam allergies.",
    avoidOrCaution:
      "Patients with known congenital or acquired QT prolongation, history of torsades de pointes, myasthenia gravis, or prior cholestatic jaundice on azithromycin.",
    sideEffects: {
      common: ["Abdominal cramping", "Nausea or loose stools"],
      serious: [
        "QT interval prolongation and ventricular arrhythmia",
        "Exacerbation of myasthenia gravis weakness",
        "Hepatic dysfunction",
      ],
    },
    contraindications: [
      "Hypersensitivity to azithromycin, erythromycin, or any macrolide",
      "History of cholestatic jaundice/hepatic dysfunction associated with prior azithromycin",
    ],
    precautions: [
      "Screen ECG/medications for additive QT-prolonging drugs in cardiac patients",
      "Separate from aluminum/magnesium antacids by at least 2 hours",
    ],
    drugInteractions: [
      {
        drug: "Amiodarone / Sotalol",
        severity: "Major",
        mechanism: "Additive cardiac repolarization delay increases torsades de pointes arrhythmia risk.",
        clinicalAdvice: "Avoid co-administration or monitor telemetry closely.",
      },
      {
        drug: "Warfarin",
        severity: "Moderate",
        mechanism: "Unpredictable potentiation of anticoagulant effect.",
        clinicalAdvice: "Monitor INR closely during and after the 3–5 day course.",
      },
    ],
    potentialHarmReasons: [
      "Can lengthen heart electrical recovery (QT interval), risking sudden arrhythmia when combined with antiarrhythmics or low potassium.",
    ],
    dosageAdministration: {
      adult: "500 mg once daily for 3 days, OR 500 mg day 1 followed by 250 mg once daily days 2–5.",
      pediatric: "10 mg/kg once daily for 3 days (oral suspension).",
      renalAdjustment: "No adjustment for mild-to-moderate impairment; caution if GFR < 10 mL/min.",
      referenceSource: "IDSA Community Pneumonia Guidelines & WHO Essential Medicines",
    },
    genericAlternatives: [
      { name: "Azithral 500", manufacturer: "Alembic", region: "South Asia", strength: "500 mg" },
      { name: "Azithromycin Sandoz", manufacturer: "Sandoz", region: "Europe", strength: "500 mg" },
    ],
    plainLanguageSummary: {
      whyPrescribed:
        "Azithromycin stops bacteria from building proteins they need to multiply and stays active in tissues for days after a short course.",
      commonSideEffects:
        "Mild stomach cramping or loose stools are the most common reactions.",
      whoShouldAvoid:
        "Anyone with known heart rhythm prolongation (long QT), myasthenia gravis, or macrolide allergy needs careful evaluation before taking it.",
      keyPrecautions:
        "Do not take magnesium or aluminum antacids within 2 hours of your tablet, and avoid combining with other heart-rhythm drugs unless cleared by your doctor.",
      questionsForDoctor: [
        "Is a 3-day or 5-day schedule appropriate for my infection?",
        "Does this interact with my heart rhythm or blood thinner medication?",
      ],
    },
    safetyTriggers: {
      allergies: ["Azithromycin", "Erythromycin", "Macrolides"],
      conditions: ["Arrhythmia", "Myasthenia gravis", "Liver disease"],
      minAge: 6,
      pregnancyRisk: "Safe with monitoring",
    },
    localStockStatus: "Limited stock",
    lastVerified: "2026-11-19",
    packagingSignature: {
      stripColor: "3-tablet blue/silver blister",
      imprintCode: "ZTM 500",
      barcode: "0300693050038",
    },
  },
  {
    id: "enoxaparin-40",
    atcCode: "B01AB05",
    primaryBrand: "Clexane",
    brandNames: ["Clexane", "Lovenox", "Lonopin"],
    genericName: "Enoxaparin Sodium",
    activeIngredients: [{ name: "Enoxaparin sodium", strength: "40 mg / 0.4 mL" }],
    primaryStrength: "40 mg / 0.4 mL",
    manufacturer: {
      name: "Sanofi",
      country: "France",
      gmpStatus: "EMA, FDA & WHO-GMP Certified",
    },
    therapeuticClass: "Low Molecular Weight Heparin (LMWH)",
    dosageForm: "Solution for injection",
    routeOfAdministration: "Intravenous / Subcutaneous",
    prescriptionStatus: "Controlled",
    pregnancyCategory: "Category B",
    regulatoryApprovals: ["FDA", "EMA", "WHO EML", "TGA", "MHRA"],
    regionsAvailable: ["North America", "Europe", "South Asia", "Middle East", "Asia-Pacific"],
    whyPrescribed:
      "Hospital and outpatient injectable anticoagulant used to prevent or treat deep vein clots, pulmonary embolism, and acute coronary syndromes.",
    treatedConditions: [
      "Post-surgical DVT prophylaxis",
      "Acute DVT and pulmonary embolism",
      "Unstable angina / NSTEMI",
      "Obstetric thromboprophylaxis",
    ],
    suitableCandidates:
      "Surgical, immobilized, or pregnant patients requiring rapid, predictable parenteral anticoagulation.",
    avoidOrCaution:
      "Patients with active major bleeding, history of heparin-induced thrombocytopenia (HIT) within 100 days, or impending neuraxial spinal puncture.",
    sideEffects: {
      common: ["Injection-site bruising", "Mild local soreness"],
      serious: [
        "Major hemorrhage",
        "Heparin-induced thrombocytopenia (HIT)",
        "Spinal/epidural hematoma",
      ],
    },
    contraindications: [
      "Active major bleeding",
      "History of immune-mediated heparin-induced thrombocytopenia",
      "Hypersensitivity to enoxaparin, heparin, or pork products",
    ],
    precautions: [
      "Inject subcutaneously into anterolateral abdominal wall; do not expel the small air bubble in pre-filled syringes",
      "Monitor platelet counts periodically during therapy",
    ],
    drugInteractions: [
      {
        drug: "Apixaban / Warfarin / Aspirin",
        severity: "Major",
        mechanism: "Dual anticoagulation or antiplatelet effect sharply increases internal bleeding risk.",
        clinicalAdvice: "Only overlap under structured hospital bridging protocols.",
      },
      {
        drug: "Ketorolac / Ibuprofen",
        severity: "Major",
        mechanism: "Inhibits platelet function and gastric mucosal protection.",
        clinicalAdvice: "Avoid concurrent systemic NSAIDs.",
      },
    ],
    potentialHarmReasons: [
      "Cleared renally; severe kidney failure can cause prolonged anticoagulation and spontaneous internal bleeding.",
      "Epidural catheters placed or removed while enoxaparin is active can cause compressive spinal hematomas.",
    ],
    dosageAdministration: {
      adult: "40 mg subcutaneously once daily for prophylaxis; 1 mg/kg every 12 hours for acute DVT/PE treatment.",
      pediatric: "Age- and weight-adjusted anti-Xa-guided dosing in pediatric hematology.",
      renalAdjustment: "If CrCl < 30 mL/min, reduce prophylaxis to 30 mg once daily and treatment to 1 mg/kg once daily.",
      referenceSource: "ASH Venous Thromboembolism Guidelines & EMA SmPC",
    },
    genericAlternatives: [
      { name: "Inhixa 40 mg", manufacturer: "Techdow", region: "Europe", strength: "40 mg / 0.4 mL" },
      { name: "Lonopin 40", manufacturer: "Bharat Serums", region: "South Asia", strength: "40 mg / 0.4 mL" },
    ],
    plainLanguageSummary: {
      whyPrescribed:
        "Clexane prevents dangerous blood clots after surgery, during hospital stays, or when fast blood thinning is required.",
      commonSideEffects:
        "Small bruises around the belly injection site are common; rotating sides daily helps.",
      whoShouldAvoid:
        "Anyone with active bleeding or a past allergic platelet drop from heparin must not receive enoxaparin.",
      keyPrecautions:
        "Never rub the skin after injecting, as rubbing increases bruising. Seek urgent care if you notice blood in urine, black stools, or sudden severe back pain.",
      questionsForDoctor: [
        "Can a nurse demonstrate the pinch-and-inject technique before discharge?",
        "For how many days after surgery do I continue injections?",
      ],
    },
    safetyTriggers: {
      allergies: ["Heparin", "Enoxaparin"],
      conditions: ["Active bleeding", "Severe kidney impairment"],
      minAge: 18,
      pregnancyRisk: "Safe with monitoring",
    },
    localStockStatus: "Limited stock",
    lastVerified: "2026-11-29",
    packagingSignature: {
      stripColor: "Pre-filled safety syringe tray",
      imprintCode: "40 mg / 0.4 mL",
      barcode: "3664798040011",
    },
  },
];

export const THERAPEUTIC_CLASSES = Array.from(
  new Set(MEDICINES.map((m) => m.therapeuticClass))
);

export const ALL_DOSAGE_FORMS = Array.from(
  new Set(MEDICINES.map((m) => m.dosageForm))
);

export const ALL_MANUFACTURERS = Array.from(
  new Set(MEDICINES.map((m) => m.manufacturer.name))
);

export const ALL_REGULATORY_BODIES = ["FDA", "EMA", "WHO EML", "PMDA", "TGA", "MHRA"] as const;

export const ALL_REGIONS = [
  "North America",
  "Europe",
  "South Asia",
  "East Asia",
  "Middle East",
  "Asia-Pacific",
];

export const COMMON_ALLERGY_OPTIONS = [
  "Penicillin",
  "Cephalosporins",
  "Sulfa drugs",
  "NSAIDs / Aspirin",
  "Heparin",
  "Macrolides",
  "Statins",
];

export const COMMON_CONDITION_OPTIONS = [
  "Severe kidney impairment",
  "Liver disease",
  "Heart disease",
  "Arrhythmia",
  "Active bleeding",
  "Diabetes",
  "High potassium",
  "Myasthenia gravis",
];
