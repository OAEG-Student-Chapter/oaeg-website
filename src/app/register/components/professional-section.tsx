"use client";
import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import type { FormValues } from "../lib/schema";
import { FormField } from "./form-field";
import styles from "../register-form.module.css";

export const ProfessionalSection: React.FC = () => {
    const { control } = useFormContext<FormValues>();
    const { fields, append, remove } = useFieldArray({
        control,
        name: "professionalBodies",
    });

    return (
        <div className={styles.repeatableList}>
            {fields.map((field, index) => (
                <div key={field.id} className={styles.repeatableBlock}>
                    <div className={styles.repeatableHeader}>
                        <h4 className={styles.subSectionTitle}>
                            Professional Body{" "}
                            {String(index + 1).padStart(2, "0")}
                        </h4>
                        {fields.length > 1 && (
                            <button
                                type="button"
                                className={styles.removeButton}
                                onClick={() => remove(index)}
                            >
                                Remove
                            </button>
                        )}
                    </div>
                    <div className={styles.formGrid}>
                        <FormField
                            name={`professionalBodies.${index}.body`}
                            label="Professional Body"
                            placeholder="Professional Body"
                        />
                        <FormField
                            name={`professionalBodies.${index}.number`}
                            label="Membership Number"
                            placeholder="Membership Number"
                        />
                    </div>
                </div>
            ))}
            <button
                type="button"
                className={styles.addButton}
                onClick={() => append({ body: "", number: "" })}
            >
                + Add Another Professional Body
            </button>
        </div>
    );
};
