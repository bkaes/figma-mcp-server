# Signing Workflows - FigJam Notes

**Source:** FigJam Board "Signing Workflows"
**File ID:** Kn6BBKnGCkv6v2xbQA1tqg
**Last Modified:** 2025-10-15
**Extracted:** 2025-10-15

---

## Overview

This document contains notes extracted from the "Signing Workflows" FigJam board, which maps out the workflows for handling different types of notary signings (RON - Remote Online Notarization, Mobile Notary, and combination scenarios).

---

## Workflow 1: "Likely RON" Path

### User Action
- **The user selects "likely RON"**

### Requirements & Behavior

#### Property Address
- Property address is then required
- We need to decide what all we want required for Signers Choice
- Is property address going to be required for Signers Choice? If yes, keep. If no, strip away and put at signing level
- Do we want to add a RON eligible button? If we keep the property address here, whether we require it or not, the users could then at least check if the signing is RON eligible

#### Documents
- **RON Docs are not required on initial upload**
- NC handling communication for making sure docs are there before the signing
- In a RON likely file this won't exist (referring to mobile-specific field)

#### Participant/Signer Contact Info
- Participant Required regardless, However the required fields would change
- **The Email would be required in this instance because it is setup for "RON likely"**

#### Date/Time
- Good Data -- could also send reminders/follow ups and pre-populate based on this date

---

## Workflow 2: "Likely Mobile" Path

### User Action
- **The user selects "likely Mobile"**

### Requirements & Behavior

#### Address Handling
- **For Mobile Signings -- Addresses will be handled only at the Signing level**
- If only a mobile signing, the Property address likely won't be entered

#### Documents
- **Mobile doesn't require docs at the time of scheduling**

#### Participant/Signer Contact Info
- Default to Signer Type for first participant
- One of the following would be entered/selected:
  - Email (field)
  - Phone Number (field)
  - Do not contact the signer (toggle)
- If we give the "Do not contact the signer" option we would likely not even save the phone/email/ grey out the field, dont send the #/email to signature? Maybe add it to prescheduling notes?
- From Chris: "You could just say contact info is needed. The UI doesn't require it, but maybe the API does. An option for 'do not contact signer' makes sense, because Choice may require phone and email. If contact can be made, then I'm just thinking you format the phone number and combine multiple numbers and emails. Could get fancy and put the name of the person associated with the number in parenthesis."

#### Other Fields
- This isn't required -- it's a nice to have for clients (referring to certain optional field)

---

## Workflow 3: "Mobile and RON" Path

### User Action
- **The user selects "Mobile and RON"**
- **Require all of the fields for both**

### Requirements & Behavior

#### Address
- Property Address is then required
- Signing address for mobile should only be handled at the signing level

#### Contact Info
- Require Email + Phone for signer
- Can add "Notary should not contact signer option"

#### General Note
- At this time the Both and neither process are the same flow. Require all necessary fields for both

---

## RON vs Mobile: Key Differences

### What requirements are different for a RON signing that don't exist in a mobile signing?

1. **Property Address** (Potentially)
2. **Signer Has SSN**
3. **Notary pool Input** - Specific State notary required
4. **DateTime requirements** - if we don't allow creation of RON signing within 3 hours of scheduled time
5. **Is undefined time handled the same in both SigC + NC**
6. **Confirm Date time**

### SSN Handling
- If at least one person does not have a social -- the metadata needs to show No SSN
- RON Future consideration will be at a participant level
- NC is setup to handle it at the signing level

---

## NotaryCam Integration

### API Documentation
- https://apidocs.notarycam.com/docs/api-v4/0554836c4e7fe-version-4-api

### NotaryCam Signing Workflow
1. Search Users
2. Create Users
3. Create Transaction WITH Participants ← Combined step saves 1 API call
4. Add Documents
5. Set Metadata
6. Activate Transaction

### Information the user could/would input for NC signing per endpoint:
- **Create Transaction:** At least one participant
- **Update for RON → Mobile:** Depends on whether we require a participant for mobile
- **Add Documents endpoint:** We can allow them to add documents, not required
- **Set Metadata**

### Metadata Considerations
- Need to finalize what fields we want set in the metadata

### API Fields (SYNC Create Signing API)
```javascript
// "partnerFileId": "",
// "contactEmail": "", (Changed -- see notes and question below)
// "fileNumber": "",
// "signerNames": "",
// "signerContactInfo": "",
// "type": "",
// "locationDescription": "", (optional)
// "street1": "",
// "street2": "", (optional)
// "city": "",
// "stateAbbr": "",
// "zip": "",
// "county": "", (optional; zip used to look up county)
// "propertyStateAbbr": "",
// "preSchedulingNotes": "", (optional)
// "postSchedulingNotes": "", (optional)
// "notesForSignature": "", (optional)
// "signingDateTime": "MM/dd/yyyy",
// "scansRequired": true (optional),
// "rate": 125 (optional),
// "language": "Spanish" (optional),
// "noDocs": true (optional),
// "skipOtto": true (optional),
// "local": false (optional),
// "lenderName": "XYZ Company Name" (optional),
// "lenderEmail": "email1@xyz.com, email2@xyz.com" (optional),
// "preferredNotary": "<name or email>" (optional),
```

---

## Open Questions

### Critical Questions
1. **Is Email a valid option for signers for Mobile?**
2. **Are we requiring at least 1 participant on a Mobile signing?**

### Integration Questions
3. **If NotaryCam is sending out communications** - they are allowing the submitter to add additional documents to the transaction. We need to display any documents in Signers Choice that may be added through NotaryCam UI. Do we want to listen to addition participants added to the RON signing?

4. **Documents processed webhook** - when we submit documents we are not receiving a document ID back. So if someone uploads a new document to NotaryCam via NC, SChoice needs to be aware of that change, but there's not a good way to get that info back without API changes.

---

## UI/UX Considerations

### RON Eligibility Check
- Check RON Eligibility button/feature discussed
- Could auto-check address RON Eligibility

### Auto-open Accordion
- If RON is selected could auto-open the accordion

### Expiration Date
- Expiration Date - Configurable based on enterprise
- **Note:** Probably not MVP

---

## Workflow Transitions

### RON → Mobile
When switching from RON to Mobile workflow considerations

### Mobile → RON
When switching from Mobile to RON workflow considerations

---

## Notes by Category

### Address Management
- Property address handling differs significantly between RON and Mobile
- RON: Property address may be required at file level
- Mobile: Address only at signing level
- Both: Requires both types of addresses

### Contact Information
- RON: Email required
- Mobile: Email OR Phone OR "Do not contact"
- Both: Email + Phone required

### Document Requirements
- RON: Not required at initial upload, NC handles follow-up
- Mobile: Not required at scheduling
- Both: TBD

### Participant Requirements
- RON: Participant required, specific fields vary
- Mobile: May not require participant (open question)
- Both: Participant required with all fields

---

## Action Items

- [ ] Decide on property address requirement for Signers Choice
- [ ] Finalize metadata fields for NC integration
- [ ] Determine if email is valid for Mobile signers
- [ ] Clarify participant requirements for Mobile signings
- [ ] Address document webhook/ID issue with NotaryCam
- [ ] Design RON eligibility check feature
- [ ] Determine expiration date configuration requirements

---

*Extracted from FigJam using Figma MCP Server*
