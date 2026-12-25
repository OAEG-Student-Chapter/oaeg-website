"use client";
import React from "react";
import { RadioField } from "./form-field";

export const MembershipSection: React.FC<{ section?: number }> = ({
    section = 1,
}) => {
    if (section === 2) {
        return (
            <RadioField
                name="membershipType"
                label="Membership Type"
                required
                options={["Annual Membership", "Life Membership"]}
            />
        );
    }
    return (
        <RadioField
            name="membershipCategory"
            label="Membership Category"
            required
            options={["Corporate Member", "Student Member"]}
        />
    );
};
