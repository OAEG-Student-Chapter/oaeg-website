"use client";
import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import type { FormValues } from "../lib/schema";
import { FormField, RadioField } from "./form-field";
import styles from "../register-form.module.css";

export const ChildrenSection: React.FC = () => {
    const { control, watch } = useFormContext<FormValues>();
    const isMarried = watch("isMarried");
    const hasChildren = watch("hasChildren");

    const { fields, append, remove } = useFieldArray({
        control,
        name: "children",
    });

    if (isMarried !== "Yes" || hasChildren !== "Yes") return null;

    return (
        <div className={styles.repeatableList}>
            {fields.map((field, index) => (
                <div key={field.id} className={styles.repeatableBlock}>
                    <div className={styles.repeatableHeader}>
                        <h4 className={styles.subSectionTitle}>
                            Child {String(index + 1).padStart(2, "0")}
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
                            name={`children.${index}.name`}
                            label="Name"
                            required
                            placeholder="Child Name"
                        />
                        <FormField
                            name={`children.${index}.dob`}
                            label="Date of Birth"
                            required
                            type="date"
                        />
                        <RadioField
                            name={`children.${index}.gender`}
                            label="Gender"
                            required
                            options={["Son", "Daughter"]}
                            fullWidth
                        />
                    </div>
                </div>
            ))}
            <button
                type="button"
                className={styles.addButton}
                onClick={() => append({ name: "", dob: "", gender: "" })}
            >
                + Add Another Child
            </button>
        </div>
    );
};
