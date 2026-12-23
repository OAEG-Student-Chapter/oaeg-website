import {
    buildPayload,
    formSchema,
    STEP_FIELDS,
} from "../src/app/register/lib/schema";

const validFormInput = {
    emailAddress: "applicant@example.com",
    membershipCategory: "Student Member" as const,
    membershipType: "" as const,
    fullName: "Nimal Perera",
    nameWithInitials: "N. Perera",
    nameCalledByFriends: "Nimal",
    dateOfBirth: "1998-05-10",
    mobilePhone: "+94711234567",
    homePhone: "",
    emailForCommunication: "applicant@example.com",
    addressForCorrespondence: "123 Galle Road, Colombo 03",
    yearOfFirstAL: "2017",
    isObaMember: "No" as const,
    obaMembershipNumber: "",
    university: "University of Moratuwa" as const,
    universityOther: "",
    faculty: "Engineering" as const,
    facultyOther: "",
    degreeAwarded: "BSc Engineering",
    fieldOfSpecialization: "Computer Science and Engineering",
    yearOfGraduation: "2022",
    ieslMembershipType: "Student" as const,
    ieslMembershipNumber: "",
    expertiseAreas: "Software Engineering",
    hasOtherProfessionalMemberships: "No" as const,
    professionalBodies: [{ body: "", number: "" }],
    workplaceName: "",
    workplaceAddress: "",
    designation: "",
    isMarried: "No" as const,
    spouseName: "",
    spouseOccupation: "",
    hasChildren: "" as const,
    children: [{ name: "", dob: "", gender: "" as const }],
    referrals: [{ name: "", number: "" }],
};

describe("registration form schema", () => {
    it("includes emailAddress in step 1 fields", () => {
        expect(STEP_FIELDS[1]).toContain("emailAddress");
        expect(STEP_FIELDS[1]).toContain("membershipCategory");
    });

    it("accepts a valid registration payload", () => {
        const result = formSchema.safeParse(validFormInput);
        expect(result.success).toBe(true);
    });

    it("rejects invalid enum values with custom messages", () => {
        const result = formSchema.safeParse({
            ...validFormInput,
            membershipCategory: "Invalid Category",
            isObaMember: "Maybe",
            isMarried: "",
        });
        expect(result.success).toBe(false);
        if (!result.success) {
            const messages = result.error.issues.map((i) => i.message);
            expect(messages).toContain("Please select your membership category.");
            expect(messages).toContain(
                "Please answer whether you already have an OBA membership.",
            );
            expect(messages).toContain("Please answer whether you are married.");
        }
    });

    it("validates all children entries when married with children", () => {
        const result = formSchema.safeParse({
            ...validFormInput,
            isMarried: "Yes",
            hasChildren: "Yes",
            children: [
                { name: "Child One", dob: "2020-01-01", gender: "Son" },
                { name: "", dob: "", gender: "" },
            ],
        });
        expect(result.success).toBe(false);
        if (!result.success) {
            const paths = result.error.issues.map((i) => i.path.join("."));
            expect(paths).toContain("children.1.name");
            expect(paths).toContain("children.1.dob");
            expect(paths).toContain("children.1.gender");
        }
    });

    it("builds a properly structured database payload", () => {
        const parsed = formSchema.parse(validFormInput);
        const payload = buildPayload(parsed);
        expect(payload.member.email_address).toBe("applicant@example.com");
        expect(payload.schoolDetails?.is_oba_member).toBe(false);
        expect(payload.maritalDetails?.is_married).toBe(false);
        expect(payload.workDetails).toBeUndefined();
    });
});
