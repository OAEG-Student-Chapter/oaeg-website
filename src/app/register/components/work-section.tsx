"use client";
import React from "react";
import { FormField } from "./form-field";
import styles from "../register-form.module.css";

export const WorkSection: React.FC = () => {
    return (
        <div className={styles.formGrid}>
            <FormField
                name="workplaceName"
                label="Workplace Name"
                placeholder="Workplace Name (Optional)"
            />
            <FormField
                name="designation"
                label="Designation"
                placeholder="Designation (Optional)"
            />
            <FormField
                name="workplaceAddress"
                label="Workplace Address"
                placeholder="Workplace Address (Optional)"
                className={styles.fullWidth}
            />
        </div>
    );
};
