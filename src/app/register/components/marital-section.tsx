"use client";
import React from "react";
import { RadioField } from "./form-field";

export const MaritalSection: React.FC = () => {
    return (
        <RadioField
            name="isMarried"
            label="Are you married?"
            required
            options={["Yes", "No"]}
        />
    );
};
