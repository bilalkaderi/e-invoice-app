"use client";

import { useFormStatus } from "react-dom";

export default function DemoButton(){
    const {pending}= useFormStatus();

    return(
        <button className="button button-outline w-full" disabled={pending}>
            {pending ? "Opening the demo..." : "Try the demo"}
        </button>
    );
}