import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AcademicsPage: React.FC = () => {
    return (
        <>
            <Header />
            <main className="container mx-auto p-4">
                <h1 className="text-3xl font-bold mb-4">Academics</h1>
                <section>
                    <h2 className="text-2xl font-semibold mb-2">Academic Programs Overview</h2>
                    <p>Information about Primary, Secondary, IB, and other programs.</p>
                </section>
                <section className="mt-6">
                    <h2 className="text-2xl font-semibold mb-2">Departments</h2>
                    <p>Overview of Science, Arts, Humanities departments.</p>
                </section>
                <section className="mt-6">
                    <h2 className="text-2xl font-semibold mb-2">Curriculum Highlights</h2>
                    <p>Educational philosophy and curriculum details.</p>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default AcademicsPage;
