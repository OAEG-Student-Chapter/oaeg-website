"use client";
import React from "react";
import { FormField, DateField } from "./form-field";
import styles from "../register-form.module.css";

export const PersonalDetailsSection: React.FC = () => {
    return (
        <div className={styles.formGrid}>
            <FormField
                name="fullName"
                label="Full Name"
                required
                placeholder="Full Name"
            />
            <FormField
                name="nameWithInitials"
                label="Name with Initials"
                required
                placeholder="Name with Initials"
            />
            <FormField
                name="nameCalledByFriends"
                label="Name called by friends"
                placeholder="Name called by friends"
            />
            <DateField
                name="dateOfBirth"
                label="Date of Birth"
                required
            />
            <FormField
                name="mobilePhone"
                label="Mobile Phone"
                required
                type="tel"
                placeholder="+94711231234"
                hint="Please include the country code when entering your phone numbers. Example: +94711231234"
            />
            <FormField
                name="homePhone"
                label="Home Phone (Land)"
                type="tel"
                placeholder="Home Phone (Land)"
            />
            <FormField
                name="emailForCommunication"
                label="Email Address for e-communication"
                required
                type="email"
                placeholder="you@example.com"
            />
            <FormField
                name="addressForCorrespondence"
                label="Address for Correspondence"
                required
                placeholder="Address for Correspondence"
                className={styles.fullWidth}
            />
        </div>
    );
};
