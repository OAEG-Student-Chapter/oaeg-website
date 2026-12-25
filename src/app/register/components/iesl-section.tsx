"use client";
import React from "react";
import { FormField, RadioField } from "./form-field";
import styles from "../register-form.module.css";

export const IeslSection: React.FC = () => {
    return (
        <div className={styles.formGrid}>
            <RadioField
                name="ieslMembershipType"
                label="IESL Membership Type"
                required
                options={["Student", "Associate", "Member", "Fellow"]}
                fullWidth
            />
            <FormField
                name="ieslMembershipNumber"
                label="IESL Membership Number"
                placeholder="IESL Membership Number"
            />
            <FormField
                name="expertiseAreas"
                label="Expertise Areas"
                placeholder="Expertise Areas (e.g. Structural Engineering, Software Engineering)"
                className={styles.fullWidth}
            />
            <RadioField
                name="hasOtherProfessionalMemberships"
                label="Do you have any other professional memberships?"
                required
                options={["Yes", "No"]}
                fullWidth
            />
        </div>
    );
};
