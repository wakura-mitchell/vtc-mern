import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AboutUsPage: React.FC = () => {
    return (
        <>
            <Header />
            <main className="container mx-auto p-4">
                <h1 className="text-3xl font-bold mb-4">About Us</h1>
                <section>
                    <h2 className="text-2xl font-semibold mb-2">Mission, Vision, and Values</h2>
                    <p>Our mission is to provide quality education...</p>
                    <p>Our vision is to nurture lifelong learners...</p>
                    <p>Our values include integrity, respect, and excellence.</p>
                </section>
                <section className="mt-6">
                    <h2 className="text-2xl font-semibold mb-2">History of the School</h2>
                    <p>The school was founded in...</p>
                </section>
                <section className="mt-6">
                    <h2 className="text-2xl font-semibold mb-2">Leadership and Staff Directory</h2>
                    <p>Details about leadership and staff will be managed via the admin dashboard.</p>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default AboutUsPage;
