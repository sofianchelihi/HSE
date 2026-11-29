import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import SectionCard from '@/Components/Home/SectionCard';
import InputField from '@/Components/Home/InputField';

const INPUT_CLASS =
    'w-full bg-slate-50 border-[1.5px] border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-100 outline-none transition';

export default function Contact() {
    const { t } = useTranslation();
    const [submitted, setSubmitted] = useState(false);

    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const handleSubmit = (e: { preventDefault(): void }) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-indigo-50 px-4 py-8">
            <div className="mx-auto max-w-3xl">
                {/* Header */}
                <div className="mb-8 text-center">
                    <div className="mb-4 flex items-center">
                        <Link
                            href="/home"
                            className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md"
                        >
                            <i className="fas fa-arrow-left text-xs transition-transform duration-200 group-hover:-translate-x-0.5" />
                            {t('contact.return')}
                        </Link>
                    </div>
                    <div className="mb-4 inline-flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/25">
                            <i className="fas fa-headset text-white"></i>
                        </div>
                        <span className="text-2xl font-bold text-slate-800">
                            Complaint<span className="text-blue-600">Hub</span>
                        </span>
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-800">
                        {t('contact.title')}
                    </h1>
                    <p className="mt-2 text-sm text-slate-500">
                        {t('contact.subtitle')}
                    </p>
                </div>

                {submitted ? (
                    <div className="rounded-3xl border border-slate-200/60 bg-white p-10 text-center shadow-[0_10px_40px_-15px_rgba(15,23,42,0.08)]">
                        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                            <i className="fas fa-check-circle text-3xl text-emerald-500"></i>
                        </div>
                        <h2 className="text-xl font-bold text-slate-800">
                            {t('contact.title')}
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            {t('contact.dataPrivacy')}
                        </p>
                        <Link
                            href="/home"
                            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40"
                        >
                            <i className="fas fa-home"></i>
                            {t('contact.return')}
                        </Link>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-8 rounded-3xl border border-slate-200/60 bg-white p-6 shadow-[0_10px_40px_-15px_rgba(15,23,42,0.08)] md:p-10"
                    >
                        {/* Contact Info */}
                        <SectionCard
                            icon="fas fa-user-circle"
                            iconBg="bg-blue-50 text-blue-600"
                            title={t('contact.title')}
                            subtitle={t('contact.subtitle')}
                        >
                            <div className="space-y-4">
                                <InputField label={t('contact.name')} required error="">
                                    <input
                                        type="text"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        placeholder={t('contact.namePlaceholder')}
                                        className={INPUT_CLASS}
                                        required
                                    />
                                </InputField>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <InputField label={t('contact.email')} required error="">
                                        <input
                                            type="email"
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder={t('contact.emailPlaceholder')}
                                            className={INPUT_CLASS}
                                            required
                                        />
                                    </InputField>

                                    <InputField label={t('contact.phone')} required={false} error="">
                                        <div className="flex">
                                            <span className="inline-flex items-center rounded-l-xl border border-r-0 border-slate-200 bg-slate-100 px-3 text-sm font-semibold text-slate-500">
                                                +213
                                            </span>
                                            <input
                                                type="tel"
                                                value={form.phone}
                                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                                placeholder="5XX XX XX XX"
                                                className={`${INPUT_CLASS} rounded-l-none`}
                                            />
                                        </div>
                                    </InputField>
                                </div>
                            </div>
                        </SectionCard>

                        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

                        {/* Message */}
                        <SectionCard
                            icon="fas fa-envelope"
                            iconBg="bg-indigo-50 text-indigo-600"
                            title={t('contact.subject')}
                            subtitle={t('contact.subjectPlaceholder')}
                        >
                            <div className="space-y-4">
                                <InputField label={t('contact.subject')} required error="">
                                    <input
                                        type="text"
                                        value={form.subject}
                                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                        placeholder={t('contact.subjectPlaceholder')}
                                        className={INPUT_CLASS}
                                        required
                                    />
                                </InputField>

                                <InputField label={t('contact.message')} required error="">
                                    <textarea
                                        rows={5}
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        placeholder={t('contact.messagePlaceholder')}
                                        className={INPUT_CLASS}
                                        required
                                    ></textarea>
                                </InputField>
                            </div>
                        </SectionCard>

                        {/* Actions */}
                        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-4 sm:flex-row">
                            <button
                                type="button"
                                onClick={() => window.history.back()}
                                className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-800"
                            >
                                <i className="fas fa-times-circle"></i> {t('contact.return')}
                            </button>

                            <button
                                type="submit"
                                className="cursor-pointer inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 px-10 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40 active:translate-y-0"
                            >
                                <i className="fas fa-paper-plane"></i>
                                {t('contact.submit')}
                            </button>
                        </div>
                    </form>
                )}

                <p className="mt-6 text-center text-xs text-slate-400">
                    <i className="fas fa-lock mr-1"></i> {t('contact.dataPrivacy')}
                </p>
            </div>
        </div>
    );
}
