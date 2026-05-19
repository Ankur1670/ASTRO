"use client";

import { useRouter } from "next/navigation";
import { FaCheck } from "react-icons/fa";
import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/main";
export default function ThankYou() {
    const router = useRouter();

    return (
        <section className="thankyou-section">
            <PageBanner data={pageBannerData} />
            <div className="thankyou-container">

                {/* ICON */}
                <div className="thankyou-icon">
                    <FaCheck />
                </div>

                {/* TITLE */}
                <h1 className="thankyou-title">Thank You</h1>

                {/* MESSAGE */}
                <p className="thankyou-text">
                    Thank you very much for filling this form. We will connect with you shortly.
                </p>

                {/* BUTTON */}
                <button
                    className="thankyou-btn"
                    onClick={() => router.push("/")}
                >
                    HOME PAGE
                </button>

            </div>
        </section>
    );
}