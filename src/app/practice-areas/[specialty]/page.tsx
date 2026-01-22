import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTABanner } from "@/components/sections/CTABanner";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import {
  Stethoscope,
  Syringe,
  Home,
  Baby,
  HeartOff,
  Pill,
  Wind,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  Scale,
  FileText,
} from "lucide-react";

// Practice area content data
const practiceAreaContent = {
  misdiagnosis: {
    title: "Misdiagnosis & Diagnostic Errors",
    metaTitle: "Misdiagnosis Lawyer | Medical Malpractice Attorneys",
    metaDescription:
      "Experienced misdiagnosis attorneys helping victims of diagnostic errors. Free consultation. No fee unless we win your case.",
    icon: Stethoscope,
    heroDescription:
      "When doctors fail to correctly diagnose your condition, it can lead to delayed treatment, incorrect treatment, or no treatment at all—with devastating consequences for patients and their families.",
    overview: `
      <p>Misdiagnosis is one of the most common and devastating forms of medical malpractice. Studies estimate that diagnostic errors affect approximately 12 million Americans each year, with about half of these errors having the potential to cause harm.</p>
      <p>A misdiagnosis occurs when a healthcare provider incorrectly identifies a patient's condition, fails to identify the correct condition (missed diagnosis), or delays making the correct diagnosis. Any of these errors can lead to inappropriate treatment, delayed treatment, or no treatment at all.</p>
      <p>At The Juris Law Firm, we have extensive experience representing victims of diagnostic errors. We understand the medical complexities involved in these cases and work with leading medical experts to prove that your healthcare provider breached the standard of care.</p>
    `,
    causes: [
      "Failure to order appropriate diagnostic tests",
      "Misreading or misinterpreting test results",
      "Failure to take a complete patient history",
      "Ignoring patient symptoms or complaints",
      "Failure to refer to a specialist when appropriate",
      "Inadequate follow-up on test results",
      "Cognitive biases and premature closure",
      "Poor communication between healthcare providers",
    ],
    commonConditions: [
      "Cancer (breast cancer, lung cancer, colorectal cancer)",
      "Heart attacks and cardiovascular disease",
      "Stroke and brain injuries",
      "Infections (sepsis, meningitis)",
      "Appendicitis and other acute conditions",
      "Pulmonary embolism",
      "Autoimmune diseases",
      "Mental health conditions",
    ],
    damages: [
      "Additional medical expenses from delayed or incorrect treatment",
      "Lost wages and reduced earning capacity",
      "Pain and suffering",
      "Emotional distress and mental anguish",
      "Loss of enjoyment of life",
      "Permanent disability or disfigurement",
      "Wrongful death damages for surviving family members",
    ],
    faqs: [
      {
        question: "How do I prove I was misdiagnosed?",
        answer:
          "Proving misdiagnosis requires showing that another competent doctor in the same specialty would have made the correct diagnosis under the same circumstances. We work with medical experts who review your records and testify about the standard of care. Key evidence includes your medical records, test results, and documentation of the timeline of your symptoms and treatment.",
      },
      {
        question: "What is the difference between misdiagnosis and delayed diagnosis?",
        answer:
          "Misdiagnosis occurs when a doctor identifies the wrong condition, while delayed diagnosis happens when the correct diagnosis is eventually made but only after a significant delay. Both can form the basis of a medical malpractice claim if the error caused harm to the patient.",
      },
      {
        question: "Can I sue if my condition would have progressed anyway?",
        answer:
          "Even if your condition would have progressed regardless of diagnosis, you may still have a claim if earlier diagnosis would have resulted in better outcomes, less aggressive treatment, or improved quality of life. Your attorney can help determine the impact the diagnostic delay had on your prognosis.",
      },
      {
        question: "How long do I have to file a misdiagnosis lawsuit?",
        answer:
          "The statute of limitations for medical malpractice varies by state, typically ranging from 1 to 6 years. However, many states have a 'discovery rule' that starts the clock when you discover (or should have discovered) the misdiagnosis. It's crucial to consult with an attorney as soon as possible to protect your rights.",
      },
      {
        question: "What damages can I recover in a misdiagnosis case?",
        answer:
          "Victims of misdiagnosis may recover compensation for medical expenses (past and future), lost wages and earning capacity, pain and suffering, emotional distress, and loss of enjoyment of life. In cases where misdiagnosis leads to death, surviving family members may pursue wrongful death damages.",
      },
    ],
    relatedAreas: ["surgical-errors", "wrongful-death", "medication-errors"],
  },
  "surgical-errors": {
    title: "Surgical Errors & Operating Room Negligence",
    metaTitle: "Surgical Error Lawyers | Medical Malpractice Attorneys",
    metaDescription:
      "Experienced surgical error attorneys fighting for victims of operating room negligence. Free consultation. No fee unless we win.",
    icon: Syringe,
    heroDescription:
      "Surgical errors can have life-altering consequences. From wrong-site surgery to retained surgical instruments, our attorneys hold negligent surgeons accountable.",
    overview: `
      <p>Surgery carries inherent risks, but many surgical complications are not the result of unavoidable risk—they're caused by preventable errors and negligence. When a surgeon, anesthesiologist, or surgical team fails to meet the standard of care, patients can suffer devastating, permanent injuries.</p>
      <p>Surgical errors include a wide range of mistakes that occur before, during, or after surgery. These errors can happen in any type of surgery, from routine procedures to complex operations. While some errors are immediately apparent, others may not be discovered until days, weeks, or even months later.</p>
      <p>At The Juris Law Firm, we have successfully represented victims of surgical malpractice across the country. Our attorneys understand the complexities of surgical procedures and work with medical experts to prove exactly where the standard of care was breached.</p>
    `,
    causes: [
      "Wrong-site surgery (operating on the wrong body part)",
      "Wrong-patient surgery",
      "Leaving surgical instruments or sponges inside the patient",
      "Damage to nearby organs, nerves, or blood vessels",
      "Inadequate pre-operative planning or assessment",
      "Failure to obtain informed consent",
      "Post-operative infections due to poor sterile technique",
      "Inadequate post-operative monitoring and care",
    ],
    commonConditions: [
      "Nerve damage and paralysis",
      "Internal organ damage",
      "Severe infections and sepsis",
      "Excessive bleeding requiring additional surgery",
      "Anesthesia complications",
      "Surgical site complications",
      "Chronic pain conditions",
      "Disfigurement and scarring",
    ],
    damages: [
      "Corrective surgery costs",
      "Extended hospital stays and rehabilitation",
      "Lost income during recovery",
      "Permanent disability compensation",
      "Pain and suffering",
      "Loss of quality of life",
      "Emotional and psychological trauma",
    ],
    faqs: [
      {
        question: "What is considered a surgical error?",
        answer:
          "A surgical error is a preventable mistake that occurs during surgery that falls below the accepted standard of care. This includes wrong-site surgery, leaving objects inside patients, damaging organs or nerves unnecessarily, performing the wrong procedure, and failing to properly monitor the patient during or after surgery.",
      },
      {
        question: "What is a 'never event' in surgery?",
        answer:
          "'Never events' are serious, preventable medical errors that should never occur. In surgery, this includes operating on the wrong patient, operating on the wrong body part, performing the wrong procedure, and leaving foreign objects inside a patient. These events are considered clear indicators of a problem in patient safety.",
      },
      {
        question: "I signed a consent form. Can I still sue?",
        answer:
          "Yes. Signing a surgical consent form does not waive your right to sue for medical malpractice. Consent forms acknowledge inherent surgical risks, not negligence. If your injury was caused by a surgeon's failure to meet the standard of care—not a known, accepted risk—you may have a valid claim.",
      },
      {
        question: "How do you prove surgical negligence?",
        answer:
          "We prove surgical negligence by reviewing surgical records, operative notes, anesthesia records, and nursing notes. We work with surgical experts in the same specialty who can testify about what the standard of care required and how your surgeon deviated from it.",
      },
      {
        question: "What if I don't know exactly what went wrong during surgery?",
        answer:
          "Many patients don't know exactly what happened during their surgery. Our team conducts thorough investigations, obtaining all medical records and having them reviewed by expert physicians. We can often determine what went wrong even when the surgical team has not been forthcoming.",
      },
    ],
    relatedAreas: ["anesthesia-errors", "misdiagnosis", "wrongful-death"],
  },
  "nursing-home-negligence": {
    title: "Nursing Home Negligence & Elder Abuse",
    metaTitle: "Nursing Home Negligence Lawyers | Elder Abuse Attorneys",
    metaDescription:
      "Protecting elderly victims of nursing home abuse and neglect. Experienced attorneys fighting for justice. Free consultation available.",
    icon: Home,
    heroDescription:
      "Our elderly loved ones deserve dignified, compassionate care. When nursing homes fail to provide adequate care, we hold them accountable for the harm they cause.",
    overview: `
      <p>Nursing home residents are among the most vulnerable members of our society. They depend on caregivers for their basic needs—food, hygiene, medical care, and protection from harm. When nursing homes fail these residents through negligence, abuse, or understaffing, the consequences can be devastating.</p>
      <p>Nursing home negligence takes many forms, from physical abuse and medication errors to bedsores caused by neglect and malnutrition. These failures often stem from systemic problems including inadequate staffing, poor training, and prioritizing profits over patient care.</p>
      <p>At The Juris Law Firm, we are passionate advocates for elderly victims and their families. We understand the regulatory framework governing nursing homes and know how to investigate these facilities to uncover patterns of negligence and abuse.</p>
    `,
    causes: [
      "Inadequate staffing and supervision",
      "Failure to prevent falls",
      "Medication errors and mismanagement",
      "Bedsores (pressure ulcers) from neglect",
      "Malnutrition and dehydration",
      "Physical, emotional, or sexual abuse",
      "Failure to provide necessary medical care",
      "Unsanitary conditions and infections",
    ],
    commonConditions: [
      "Bedsores (Stage 3 and Stage 4 pressure ulcers)",
      "Fractures from falls",
      "Infections (UTIs, pneumonia, sepsis)",
      "Malnutrition and weight loss",
      "Dehydration",
      "Untreated medical conditions",
      "Emotional trauma and depression",
      "Wrongful death",
    ],
    damages: [
      "Medical expenses for treating injuries from neglect",
      "Cost of transferring to a new facility",
      "Pain and suffering endured by the resident",
      "Emotional distress of resident and family",
      "Punitive damages for egregious conduct",
      "Wrongful death damages for surviving family",
      "Loss of consortium for spouses",
    ],
    faqs: [
      {
        question: "What are signs my loved one is being abused or neglected?",
        answer:
          "Warning signs include unexplained injuries (bruises, fractures), bedsores, sudden weight loss, dehydration, poor hygiene, soiled bedding, changes in behavior (withdrawal, fear, depression), medication errors, and reluctance of staff to allow visits. Trust your instincts—if something seems wrong, investigate further.",
      },
      {
        question: "Can I sue a nursing home for neglect?",
        answer:
          "Yes. Nursing homes have a legal duty to provide adequate care to their residents. When they fail to meet this duty and a resident is harmed as a result, they can be held liable for negligence. This includes both the facility and, in some cases, individual staff members.",
      },
      {
        question: "What evidence is needed for a nursing home negligence case?",
        answer:
          "Key evidence includes medical records, incident reports, staffing records, state inspection reports, photographs of injuries or conditions, witness statements, and expert testimony. We conduct thorough investigations to gather this evidence and build a strong case.",
      },
      {
        question: "What if my loved one passed away from nursing home neglect?",
        answer:
          "If nursing home negligence contributed to your loved one's death, you may have a wrongful death claim. These claims allow surviving family members to recover damages for medical expenses, funeral costs, pain and suffering before death, and loss of companionship.",
      },
      {
        question: "Should I report the nursing home to the state?",
        answer:
          "Yes, you should report suspected abuse or neglect to your state's nursing home regulatory agency (usually the Department of Health). This creates an official record and may trigger an investigation. However, reporting to the state does not substitute for pursuing a civil lawsuit to recover damages.",
      },
    ],
    relatedAreas: ["wrongful-death", "medication-errors", "misdiagnosis"],
  },
  "birth-injuries": {
    title: "Birth Injuries & Obstetric Malpractice",
    metaTitle: "Birth Injury Lawyers | Obstetric Malpractice Attorneys",
    metaDescription:
      "Experienced birth injury attorneys fighting for families affected by medical negligence during pregnancy and delivery. Free consultation.",
    icon: Baby,
    heroDescription:
      "The birth of a child should be a joyous occasion. When medical negligence causes birth injuries, our attorneys fight to secure the resources your family needs.",
    overview: `
      <p>Childbirth is a natural process, but it requires careful medical management. When doctors, nurses, or other healthcare providers make errors during pregnancy, labor, or delivery, the consequences can be devastating for both mother and child.</p>
      <p>Birth injuries can result from a variety of medical errors, including failure to monitor fetal distress, improper use of delivery instruments, delayed cesarean section, and failure to manage complications. Many birth injuries result in permanent disabilities that require a lifetime of medical care and support.</p>
      <p>At The Juris Law Firm, we understand the profound impact birth injuries have on families. Our attorneys work with leading obstetric experts to prove malpractice and fight for compensation that covers your child's lifelong care needs.</p>
    `,
    causes: [
      "Failure to monitor fetal heart rate and distress",
      "Delayed cesarean section (C-section)",
      "Improper use of forceps or vacuum extractors",
      "Failure to diagnose or treat maternal infections",
      "Failure to manage umbilical cord complications",
      "Improper administration of Pitocin",
      "Failure to address oxygen deprivation",
      "Mismanagement of high-risk pregnancies",
    ],
    commonConditions: [
      "Cerebral palsy",
      "Erb's palsy and brachial plexus injuries",
      "Hypoxic-ischemic encephalopathy (HIE)",
      "Brain damage from oxygen deprivation",
      "Shoulder dystocia injuries",
      "Bone fractures",
      "Facial paralysis",
      "Maternal injuries (uterine rupture, hemorrhage)",
    ],
    damages: [
      "Lifetime medical care costs",
      "Special education and therapy expenses",
      "Home modifications and adaptive equipment",
      "Lost earning capacity of the child",
      "Parents' lost wages for caregiving",
      "Pain and suffering (child and parents)",
      "Emotional distress and family trauma",
    ],
    faqs: [
      {
        question: "How do I know if my child's injury was caused by medical malpractice?",
        answer:
          "Not all birth injuries are caused by malpractice, but many are preventable. Signs that malpractice may have occurred include complications during delivery that weren't properly managed, delay in performing an emergency C-section, improper use of birth-assisting tools, and lack of proper monitoring. An experienced attorney can review your case and consult with medical experts.",
      },
      {
        question: "What is cerebral palsy and how is it caused?",
        answer:
          "Cerebral palsy is a group of disorders affecting movement and muscle tone, often caused by brain damage before, during, or shortly after birth. When caused by medical malpractice, it's often due to oxygen deprivation during labor and delivery. This can result from failure to monitor fetal distress, delayed C-section, or umbilical cord complications.",
      },
      {
        question: "How long do I have to file a birth injury lawsuit?",
        answer:
          "The statute of limitations varies by state. Many states have special rules for birth injuries to minors, often allowing claims to be filed until several years after the child turns 18. However, it's best to consult with an attorney as soon as possible while evidence is fresh and witnesses can be located.",
      },
      {
        question: "What compensation is available for birth injury cases?",
        answer:
          "Birth injury cases often involve substantial compensation because they account for lifetime care needs. Damages may include past and future medical expenses, therapy and rehabilitation, special education, adaptive equipment, home modifications, lost earning capacity, and pain and suffering.",
      },
      {
        question: "Can I sue if my baby seemed fine at birth but developed problems later?",
        answer:
          "Yes. Some birth injuries, particularly brain injuries, may not be immediately apparent. Developmental delays, cerebral palsy, and other conditions may only become evident months or years after birth. These delayed manifestations can still be linked to birth trauma through medical evidence.",
      },
    ],
    relatedAreas: ["wrongful-death", "surgical-errors", "misdiagnosis"],
  },
  "wrongful-death": {
    title: "Wrongful Death from Medical Malpractice",
    metaTitle: "Wrongful Death Lawyers | Medical Malpractice Attorneys",
    metaDescription:
      "Compassionate wrongful death attorneys helping families who lost loved ones to medical negligence. Free consultation. No fee unless we win.",
    icon: HeartOff,
    heroDescription:
      "Losing a loved one to medical negligence is devastating. Our compassionate attorneys help families seek justice and hold negligent healthcare providers accountable.",
    overview: `
      <p>When medical negligence takes the life of someone you love, the grief is compounded by the knowledge that their death may have been preventable. While no lawsuit can bring back your loved one, a wrongful death claim can provide financial security for your family and hold the responsible parties accountable.</p>
      <p>Medical malpractice is a leading cause of death in the United States, with some estimates suggesting that medical errors contribute to over 250,000 deaths annually. These deaths result from surgical errors, diagnostic failures, medication mistakes, hospital infections, and countless other preventable errors.</p>
      <p>At The Juris Law Firm, we approach wrongful death cases with compassion and determination. We understand the emotional toll these cases take and work to make the legal process as smooth as possible while fighting aggressively for the compensation your family deserves.</p>
    `,
    causes: [
      "Surgical errors and complications",
      "Failure to diagnose serious conditions",
      "Medication errors and overdoses",
      "Hospital-acquired infections",
      "Emergency room errors",
      "Anesthesia complications",
      "Failure to treat in a timely manner",
      "Nursing home neglect and abuse",
    ],
    commonConditions: [
      "Deaths from undiagnosed heart attacks or strokes",
      "Cancer deaths from delayed diagnosis",
      "Surgical deaths from negligent errors",
      "Deaths from untreated infections (sepsis)",
      "Anesthesia-related deaths",
      "Deaths from medication errors",
      "Deaths from hospital falls",
      "Deaths from nursing home neglect",
    ],
    damages: [
      "Medical expenses prior to death",
      "Funeral and burial costs",
      "Loss of financial support and inheritance",
      "Loss of companionship and consortium",
      "Pain and suffering endured before death",
      "Loss of parental guidance (for minor children)",
      "Emotional distress of surviving family",
    ],
    faqs: [
      {
        question: "Who can file a wrongful death lawsuit?",
        answer:
          "Generally, the personal representative of the deceased person's estate files the wrongful death lawsuit on behalf of the survivors. Eligible survivors typically include spouses, children, and sometimes parents or other dependents. The specific rules vary by state.",
      },
      {
        question: "How do you prove wrongful death from medical malpractice?",
        answer:
          "We must prove that the healthcare provider's negligence (failure to meet the standard of care) was a substantial factor in causing the death. This requires expert testimony from physicians in the relevant specialty, review of medical records, and often autopsy results.",
      },
      {
        question: "What is the difference between survival actions and wrongful death claims?",
        answer:
          "A survival action recovers damages the deceased would have been entitled to had they survived—such as pain and suffering before death and medical expenses. A wrongful death claim recovers damages suffered by the survivors—such as loss of financial support and companionship. Many cases include both claims.",
      },
      {
        question: "Is there a time limit for filing a wrongful death claim?",
        answer:
          "Yes. Each state has a statute of limitations for wrongful death claims, typically ranging from 1 to 3 years from the date of death. Some states have discovery rules that may extend this period. It's crucial to consult with an attorney promptly to protect your rights.",
      },
      {
        question: "Can we still file a claim if we settled with the hospital?",
        answer:
          "It depends on what you signed. Some settlements include releases that prevent future claims. If you haven't signed anything yet, don't sign any documents from the hospital or their insurance company before consulting with an attorney. We can review any documents to determine your options.",
      },
    ],
    relatedAreas: ["surgical-errors", "misdiagnosis", "nursing-home-negligence"],
  },
  "medication-errors": {
    title: "Medication Errors & Pharmacy Malpractice",
    metaTitle: "Medication Error Lawyers | Prescription Malpractice Attorneys",
    metaDescription:
      "Experienced medication error attorneys helping victims of prescription mistakes and pharmacy negligence. Free consultation available.",
    icon: Pill,
    heroDescription:
      "Medication errors are among the most preventable forms of medical harm. Our attorneys fight for victims of prescribing mistakes, pharmacy errors, and dangerous drug interactions.",
    overview: `
      <p>Medication errors harm an estimated 1.5 million Americans each year, making them one of the most common forms of medical negligence. These preventable mistakes can occur at any point in the medication process—from prescribing to dispensing to administering medications.</p>
      <p>Medication errors can have serious, sometimes fatal consequences. They include prescribing the wrong medication, incorrect dosages, dangerous drug interactions, and pharmacy dispensing errors. The consequences range from minor side effects to severe allergic reactions, organ damage, and death.</p>
      <p>At The Juris Law Firm, we have the experience needed to untangle complex medication error cases. We investigate the entire chain of care to identify all responsible parties and work with pharmacology experts to prove exactly how the error occurred and how it harmed you.</p>
    `,
    causes: [
      "Prescribing the wrong medication",
      "Incorrect dosage instructions",
      "Failure to check for drug allergies",
      "Dangerous drug interactions",
      "Pharmacy dispensing errors",
      "Incorrect administration in hospitals",
      "Failure to monitor medication effects",
      "Illegible prescriptions or miscommunication",
    ],
    commonConditions: [
      "Severe allergic reactions (anaphylaxis)",
      "Organ damage (liver, kidney)",
      "Heart problems from incorrect doses",
      "Overdose injuries",
      "Withdrawal symptoms from sudden discontinuation",
      "Infections from immunosuppression",
      "Bleeding disorders from blood thinner errors",
      "Death from medication toxicity",
    ],
    damages: [
      "Emergency medical treatment costs",
      "Hospitalization and ongoing care",
      "Rehabilitation and therapy",
      "Lost wages during recovery",
      "Permanent injury compensation",
      "Pain and suffering",
      "Wrongful death damages",
    ],
    faqs: [
      {
        question: "What is considered a medication error?",
        answer:
          "A medication error is any preventable event that causes or leads to inappropriate medication use or patient harm. This includes prescribing errors, dispensing errors, administration errors, and monitoring errors. Errors can involve the wrong drug, wrong dose, wrong patient, wrong route of administration, or wrong timing.",
      },
      {
        question: "Can I sue the pharmacy for giving me the wrong medication?",
        answer:
          "Yes. Pharmacies and pharmacists have a duty to accurately fill prescriptions and to check for potential drug interactions and allergies. If a pharmacy dispenses the wrong medication, wrong dosage, or fails to catch a dangerous interaction, they can be held liable for resulting harm.",
      },
      {
        question: "Who is responsible for medication errors—the doctor or the pharmacy?",
        answer:
          "Both can be liable depending on where the error occurred. If the doctor prescribed the wrong medication or dosage, they may be liable. If the pharmacist filled it incorrectly or failed to catch an obvious error, the pharmacy may share liability. We investigate thoroughly to identify all responsible parties.",
      },
      {
        question: "What if I was given too much or too little of a medication?",
        answer:
          "Dosing errors are common medication errors. Too much medication can cause overdose and toxicity, while too little may fail to treat your condition effectively. If a dosing error caused you harm, you may have a malpractice claim against the prescriber, pharmacy, or administering healthcare provider.",
      },
      {
        question: "How do you prove a medication error caused my injury?",
        answer:
          "We gather prescription records, pharmacy records, medical records, and consult with pharmacology and medical experts. These experts help establish the standard of care, how it was breached, and how the error caused your specific injuries. Blood tests and other diagnostic evidence often help prove causation.",
      },
    ],
    relatedAreas: ["misdiagnosis", "nursing-home-negligence", "wrongful-death"],
  },
  "anesthesia-errors": {
    title: "Anesthesia Errors & Malpractice",
    metaTitle: "Anesthesia Error Lawyers | Anesthesiology Malpractice Attorneys",
    metaDescription:
      "Experienced anesthesia malpractice attorneys helping victims of anesthesia errors. Brain damage, awareness during surgery. Free consultation.",
    icon: Wind,
    heroDescription:
      "Anesthesia requires precision and constant monitoring. When anesthesiologists make mistakes, the consequences—including brain damage and death—can be catastrophic.",
    overview: `
      <p>Anesthesia is a critical component of surgery that requires precise calculations, thorough patient assessment, and constant monitoring. When anesthesiologists, nurse anesthetists, or other providers make errors, the results can be catastrophic—including permanent brain damage, cardiac arrest, and death.</p>
      <p>Anesthesia errors can occur before, during, or after surgery. They include dosage mistakes, failure to review patient history, inadequate monitoring, delayed response to complications, and failure to secure the airway properly. Because anesthesia affects the body's most vital functions, even small errors can have devastating consequences.</p>
      <p>At The Juris Law Firm, we understand the complexities of anesthesia malpractice cases. Our attorneys work with anesthesiology experts to analyze exactly what went wrong and prove that the anesthesia provider's negligence caused your injuries.</p>
    `,
    causes: [
      "Incorrect anesthesia dosage",
      "Failure to review patient history and allergies",
      "Inadequate monitoring during surgery",
      "Delayed response to complications",
      "Failure to properly secure the airway",
      "Medication errors (wrong drug or route)",
      "Equipment malfunction or misuse",
      "Improper post-operative care",
    ],
    commonConditions: [
      "Brain damage from oxygen deprivation",
      "Anesthesia awareness (waking during surgery)",
      "Cardiac arrest",
      "Respiratory failure",
      "Aspiration pneumonia",
      "Nerve damage",
      "Allergic reactions",
      "Death",
    ],
    damages: [
      "Long-term care for brain injuries",
      "Treatment for psychological trauma",
      "Lost earning capacity",
      "Medical expenses (past and future)",
      "Pain and suffering",
      "Loss of quality of life",
      "Wrongful death damages",
    ],
    faqs: [
      {
        question: "What are common anesthesia errors?",
        answer:
          "Common anesthesia errors include giving too much or too little anesthesia, failing to monitor vital signs, delayed intubation, failing to recognize and treat complications, not reviewing patient history for allergies or conditions, and equipment errors. Any of these can lead to serious harm.",
      },
      {
        question: "What is anesthesia awareness?",
        answer:
          "Anesthesia awareness occurs when a patient becomes conscious during surgery but is unable to move or communicate. This can be extremely traumatic, as patients may feel pain and remember the surgical procedure. It often results from inadequate dosing or monitoring and can cause lasting psychological harm including PTSD.",
      },
      {
        question: "Who can be held liable for anesthesia malpractice?",
        answer:
          "Potentially liable parties include the anesthesiologist, certified registered nurse anesthetist (CRNA), the supervising physician, the hospital, and the surgical team if they failed to communicate important information. We investigate thoroughly to identify all responsible parties.",
      },
      {
        question: "What should I tell my attorney about my anesthesia experience?",
        answer:
          "Tell us everything you remember about before, during (if applicable), and after the procedure. Include any problems you experienced, any awareness or memories from surgery, how long recovery took, and any ongoing symptoms. Also share your complete medical history and any concerns you raised before surgery.",
      },
      {
        question: "How do you prove anesthesia malpractice?",
        answer:
          "We obtain and analyze anesthesia records, which document drug dosages, vital signs, and timing of all events. We work with anesthesiology experts who can identify where the standard of care was breached. Medical records, witness statements, and your own account of what happened are all important evidence.",
      },
    ],
    relatedAreas: ["surgical-errors", "wrongful-death", "misdiagnosis"],
  },
};

// Generate static params for all practice areas
export async function generateStaticParams() {
  return Object.keys(practiceAreaContent).map((specialty) => ({
    specialty,
  }));
}

// Generate metadata for each page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ specialty: string }>;
}): Promise<Metadata> {
  const { specialty } = await params;
  const content = practiceAreaContent[specialty as keyof typeof practiceAreaContent];

  if (!content) {
    return {
      title: "Practice Area Not Found",
    };
  }

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
    },
  };
}

export default async function PracticeAreaPage({
  params,
}: {
  params: Promise<{ specialty: string }>;
}) {
  const { specialty } = await params;
  const content = practiceAreaContent[specialty as keyof typeof practiceAreaContent];

  if (!content) {
    notFound();
  }

  const IconComponent = content.icon;

  // Get related areas data
  const relatedAreasData = content.relatedAreas.map((slug) => {
    const area = practiceAreaContent[slug as keyof typeof practiceAreaContent];
    return {
      slug,
      title: area?.title || slug,
      icon: area?.icon || Stethoscope,
    };
  });

  // Schema markup for SEO
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: content.title,
    description: content.metaDescription,
    provider: {
      "@type": "LegalService",
      name: "The Juris Law Firm",
      url: "https://attorneyformalpractice.com",
    },
    areaServed: "United States",
    serviceType: "Medical Malpractice Law",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://attorneyformalpractice.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Practice Areas",
        item: "https://attorneyformalpractice.com/practice-areas",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: content.title,
        item: `https://attorneyformalpractice.com/practice-areas/${specialty}`,
      },
    ],
  };

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            {/* Breadcrumb */}
            <nav className="text-sm mb-6 text-primary-foreground/60">
              <Link href="/" className="hover:text-primary-foreground">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/practice-areas" className="hover:text-primary-foreground">
                Practice Areas
              </Link>
              <span className="mx-2">/</span>
              <span className="text-primary-foreground">{content.title}</span>
            </nav>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-accent/20 flex items-center justify-center">
                <IconComponent className="h-8 w-8 text-accent" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold">{content.title}</h1>
            </div>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              {content.heroDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content Column */}
            <div className="lg:col-span-2 space-y-12">
              {/* Overview */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  Understanding {content.title.split(" ")[0]} Cases
                </h2>
                <div
                  className="prose prose-lg max-w-none text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: content.overview }}
                />
              </div>

              {/* Common Causes */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <AlertTriangle className="h-6 w-6 text-accent" />
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Common Causes
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {content.causes.map((cause, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 bg-secondary/30 rounded-lg"
                    >
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{cause}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Types of Injuries */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <FileText className="h-6 w-6 text-accent" />
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Types of Injuries & Conditions
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {content.commonConditions.map((condition, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 bg-secondary/30 rounded-lg"
                    >
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{condition}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Damages */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Scale className="h-6 w-6 text-accent" />
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Compensation You May Recover
                  </h2>
                </div>
                <p className="text-muted-foreground mb-6">
                  Victims of {content.title.toLowerCase()} may be entitled to significant
                  compensation for their injuries and losses, including:
                </p>
                <div className="space-y-3">
                  {content.damages.map((damage, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 border rounded-lg"
                    >
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{damage}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Consultation Form */}
                <Card className="bg-primary text-primary-foreground">
                  <CardHeader>
                    <CardTitle className="text-xl text-center">
                      Free Case Evaluation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ConsultationForm variant="dark" />
                  </CardContent>
                </Card>

                {/* Related Practice Areas */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Related Practice Areas</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {relatedAreasData.map((area) => {
                      const AreaIcon = area.icon;
                      return (
                        <Button
                          key={area.slug}
                          asChild
                          variant="ghost"
                          className="w-full justify-start"
                        >
                          <Link href={`/practice-areas/${area.slug}`}>
                            <AreaIcon className="h-4 w-4 mr-2 text-accent" />
                            {area.title}
                            <ArrowRight className="ml-auto h-4 w-4" />
                          </Link>
                        </Button>
                      );
                    })}
                  </CardContent>
                </Card>

                {/* Trust Indicator */}
                <Card className="bg-secondary/30">
                  <CardContent className="pt-6 text-center">
                    <p className="text-2xl font-bold text-foreground mb-2">
                      No Fee Unless We Win
                    </p>
                    <p className="text-muted-foreground text-sm">
                      You pay nothing unless we successfully recover compensation for
                      your {content.title.toLowerCase()} case.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQAccordion
        faqs={content.faqs}
        title={`${content.title.split(" ")[0]} FAQ`}
        description={`Common questions about ${content.title.toLowerCase()} cases and how we can help.`}
      />

      {/* CTA */}
      <CTABanner
        title={`Injured by ${content.title.split(" ")[0]}?`}
        description="Our experienced attorneys are ready to evaluate your case at no cost. Contact us today for a free, confidential consultation."
        buttonText="Get Your Free Consultation"
        buttonHref="/free-consultation"
        variant="accent"
      />
    </>
  );
}
