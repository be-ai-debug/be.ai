export const dpaContent = {
  meta: {
    title: "Data Processing Addendum — BE.AI",
    description: "Data Processing Addendum for BE.AI's managed AI-agent services including UK GDPR compliance, sub-processors, international transfers, and processing terms.",
    lastUpdated: "4 September 2025"
  },
  hero: {
    title: "Data Processing Addendum (DPA)",
    subhead: "Our processor commitments under UK GDPR"
  },
  tableOfContents: [
    { id: "parties", label: "Parties & Roles" },
    { id: "definitions", label: "Definitions" },
    { id: "scope", label: "Scope & Instructions" },
    { id: "processing-details", label: "Details of Processing" },
    { id: "security", label: "Security Measures" },
    { id: "subprocessors", label: "Sub-processors" },
    { id: "transfers", label: "International Transfers" },
    { id: "requests", label: "Data Subject Requests" },
    { id: "incidents", label: "Incidents" },
    { id: "audits", label: "Audits" },
    { id: "deletion", label: "Return/Deletion" },
    { id: "liability", label: "Liability & Indemnity" },
    { id: "precedence", label: "Order of Precedence" },
    { id: "contact", label: "Contact & Notices" },
    { id: "signatures", label: "Signatures" }
  ],
  processingDetails: {
    dataSubjects: "End customers of Customer's business who interact with AI-agent workflows",
    categories: "Contact details (name, email, phone), conversation data, booking information, business enquiry details",
    purposes: "Automated customer service, lead qualification, appointment booking, follow-up communications",
    nature: "Collection, recording, organisation, structuring, storage, adaptation, retrieval, consultation, use, disclosure by transmission",
    duration: "For the term of the Service Agreement",
    frequency: "Continuous during active workflow operations",
    retention: "As specified in Customer instructions or Service Agreement, typically 12-24 months"
  },
  sections: [
    {
      id: "parties",
      title: "Parties & Roles",
      content: `This Data Processing Addendum ("DPA") is entered into between the Customer (acting as Data Controller) and BE AI ASSIST LTD. ("BE.AI") (acting as Data Processor).

BE AI ASSIST LTD.
[Registered Address]
Company Number: [Company Number]

Under this DPA, Customer acts as the Data Controller determining the purposes and means of processing Personal Data. BE.AI acts as a Data Processor, processing Personal Data on behalf of and in accordance with Customer's documented instructions.`
    },
    {
      id: "definitions",
      title: "Definitions",
      content: `Terms used in this DPA have the meanings given in the UK GDPR and Data Protection Act 2018. Key definitions include:

**Personal Data**: Any information relating to an identified or identifiable natural person.

**Sub-processor**: Any third party appointed by BE.AI to process Personal Data on behalf of Customer.

**International Transfer**: Transfer of Personal Data from the UK to a third country or international organisation.

**Incident**: Any breach of security leading to accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to, Personal Data.`
    },
    {
      id: "scope",
      title: "Scope & Instructions",
      content: `BE.AI shall process Personal Data only:
- On documented instructions from Customer, including with regard to transfers of Personal Data to third countries
- For the specific purposes set out in the Service Agreement
- In accordance with applicable data protection laws

Customer's instructions are documented in the Service Agreement and may be updated in writing. BE.AI will inform Customer if instructions conflict with applicable law.`
    },
    {
      id: "security",
      title: "Security Measures",
      content: `BE.AI implements appropriate technical and organisational measures including:

**Technical Measures:**
- TLS encryption for data in transit
- Encryption for data at rest where feasible
- Access controls and authentication systems
- Network security and firewall protection
- Regular security monitoring and logging

**Organisational Measures:**
- Staff training on data protection
- Background checks for personnel with access to Personal Data
- Incident response procedures
- Vendor management and due diligence for hosting providers

BE.AI uses vetted cloud hosting providers with appropriate security certifications and compliance frameworks.`
    },
    {
      id: "subprocessors",
      title: "Sub-processors",
      content: `Customer provides general written authorisation for BE.AI to engage Sub-processors.

**Current Sub-processors:**
A current list of Sub-processors is maintained at: [Sub-processor List URL]

**New Sub-processors:**
BE.AI will provide at least 30 days advance notice of new Sub-processors via email and website update. Customer may object within 30 days by providing written notice. If no suitable alternative exists, either party may terminate the affected services.

**Sub-processor Requirements:**
All Sub-processors are bound by data protection obligations equivalent to those in this DPA through contractual arrangements or other legally binding acts.`
    },
    {
      id: "transfers",
      title: "International Transfers",
      content: `Where Personal Data is transferred outside the UK, BE.AI ensures appropriate safeguards are in place:

- **Adequacy Decisions**: Transfers to countries with UK adequacy decisions
- **UK International Data Transfer Addendum (UK IDTA)**: For transfers requiring additional safeguards
- **Standard Contractual Clauses**: As approved by the UK Information Commissioner's Office
- **Other Legal Bases**: As permitted under UK GDPR Article 49

Customer will be notified of the legal basis for any international transfers affecting their Personal Data.`
    },
    {
      id: "requests",
      title: "Data Subject Requests",
      content: `BE.AI will assist Customer in responding to Data Subject requests within one month of receiving Customer's instruction.

**Assistance includes:**
- Providing relevant Personal Data in BE.AI's possession
- Technical assistance for data portability requests
- Cooperation with rectification or erasure requests
- Supporting objection or restriction requests

**Direct Requests:**
If BE.AI receives direct requests from Data Subjects, it will redirect them to Customer unless required by law to respond directly. BE.AI will verify the identity of requesters before taking action.`
    },
    {
      id: "incidents",
      title: "Incidents",
      content: `BE.AI will notify Customer without undue delay (and where feasible within 72 hours) of becoming aware of any Incident.

**Notification includes:**
- Nature of the Incident and categories/approximate numbers of Data Subjects affected
- Likely consequences of the Incident
- Measures taken or proposed to address the Incident
- Point of contact for further information

BE.AI will assist Customer in fulfilling any obligation to notify supervisory authorities or Data Subjects as required by applicable law.`
    },
    {
      id: "audits",
      title: "Audits",
      content: `Customer has the right to audit BE.AI's compliance with this DPA, subject to:

**Advance Notice**: Reasonable advance notice (at least 30 days)
**Frequency**: No more than once per year unless required by supervisory authorities
**Confidentiality**: Auditors must execute appropriate confidentiality agreements
**Scope**: Audits must be reasonable in scope and duration

BE.AI may satisfy audit requirements through completion of questionnaires, provision of compliance documentation, or third-party audit reports.`
    },
    {
      id: "deletion",
      title: "Return/Deletion",
      content: `Upon termination of the Service Agreement or at Customer's written request, BE.AI will within 30 days:

- Delete or return all Personal Data in its possession or control
- Ensure Sub-processors delete or return Personal Data
- Provide written certification of deletion upon request

**Exceptions:**
BE.AI may retain Personal Data where required by applicable law, provided it implements appropriate safeguards and restricts processing to compliance purposes only.`
    },
    {
      id: "liability",
      title: "Liability & Indemnity",
      content: `Liability under this DPA is subject to the limitation of liability provisions in the Service Agreement.

**Processor Indemnity:**
BE.AI will indemnify Customer against claims arising from BE.AI's breach of this DPA or applicable data protection laws, subject to:
- Customer providing prompt written notice of claims
- BE.AI having sole control of defence and settlement
- Customer providing reasonable cooperation

Maximum liability cap aligns with the Service Agreement provisions.`
    },
    {
      id: "precedence",
      title: "Order of Precedence",
      content: `In case of conflict between documents, the following order of precedence applies:

1. **Order Form / Service Agreement**
2. **This Data Processing Addendum**
3. **Terms of Service**

This DPA prevails over any conflicting privacy or data protection terms in other agreements between the parties.`
    },
    {
      id: "contact",
      title: "Contact & Notices",
      content: `**For DPA matters:**
Email: customersupport@beaiassist.com
Phone: +44 20 3123 4567
Post: [Postal Address]

**Notice Requirements:**
- Notices must be in writing (email acceptable)
- Deemed received on next business day if sent by email before 5pm GMT
- Postal notices deemed received 3 business days after posting`
    },
    {
      id: "signatures",
      title: "Signatures",
      content: `This DPA is effective from the date of the Service Agreement and remains in force for its duration.

**Customer Signature Block:**
Name: _________________________
Title: _________________________  
Company: _____________________
Date: _________________________
Signature: ____________________

**BE.AI Signature Block:**
Name: _________________________
Title: Director
Company: BE AI ASSIST LTD.
Date: _________________________
Signature: ____________________`
    }
  ]
};