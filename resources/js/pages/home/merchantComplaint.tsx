import { useForm, Link, router } from '@inertiajs/react';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import SectionCard from '@/Components/Home/SectionCard';
import InputField from '@/Components/Home/InputField';
import BarcodeInput from '@/Components/Home/BarcodeInput';
import VoiceRecorder from '@/Components/Home/VoiceRecorder';
import PhotoUpload from '@/Components/Home/PhotoUpload';

const INPUT_CLASS =
    'w-full bg-slate-50 border-[1.5px] border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-100 outline-none transition';

type Translatable = { name: string; name_ar?: string; name_en?: string };

function localizedName(item: Translatable, lang: string): string {
    if (lang === 'ar') return item.name_ar || item.name;
    if (lang === 'en') return item.name_en || item.name;
    return item.name;
}

export default function merchantComplaint(props: {
    products: Array<{ id: number; name: string; brand_id: number; barcode: string }>;
    types: Array<{ id: number; name: string; name_ar?: string; name_en?: string }>;
}) {
    const { t, i18n } = useTranslation();
    const voiceFileRef = useRef<File | null>(null);
    const photoFilesRef = useRef<File[]>([]);

    const { data, setData, post, processing, errors } = useForm<{
        product_id: number;
        barcode: string;
        batch_number: string;
        fabrication_date: string;
        complaint_type_id: number;
        comment: string;
        voice_note: File | null;
        photos: File[];
    }>({
        product_id: -1,
        barcode: '',
        batch_number: '',
        fabrication_date: '',
        complaint_type_id: -1,
        comment: '',
        voice_note: null,
        photos: [],
    });

    const handleBarcodeChange = (e: any) => {
        setData('barcode', e);
        const input = String(e).replace(/\D/g, '');
        if (input.length === 6) {
            const product = props.products.find((p: any) => String(p.barcode).slice(-6) === input);
            if (product) {
                setData('product_id', product.id);
            }
        }
    };

    const submit = (e: { preventDefault(): void }) => {
        e.preventDefault();
        setData('voice_note', voiceFileRef.current);
        setData('photos', photoFilesRef.current);
        post('/home/merchant', { forceFormData: true });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-indigo-50 px-4 py-8">
            <div className="mx-auto max-w-3xl">
                {/* Header */}
                <div className="mb-8 text-center">
                    <div className="mb-4 flex items-center justify-between">
                        <Link
                            href="/home"
                            className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md"
                        >
                            <i className="fas fa-arrow-left text-xs transition-transform duration-200 group-hover:-translate-x-0.5" />
                            {t('merchantComplaint.return')}
                        </Link>

                        <button
                            type="button"
                            onClick={() => router.post('/home/merchant/logout')}
                            className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-500 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-300 hover:bg-rose-50 hover:shadow-md"
                        >
                            <i className="fas fa-sign-out-alt text-xs transition-transform duration-200 group-hover:translate-x-0.5" />
                            {t('merchantComplaint.logout')}
                        </button>
                    </div>
                    <div className="mb-4 inline-flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/25">
                            <i className="fas fa-bullhorn text-white"></i>
                        </div>
                        <span className="text-2xl font-bold text-slate-800">
                            Complaint<span className="text-blue-600">Hub</span>
                        </span>
                    </div>
                    <h1 className="text-3xl font-extrabold text-slate-800">
                        {t('merchantComplaint.title')}
                    </h1>
                    <p className="mt-2 text-sm text-slate-500">
                        {t('merchantComplaint.requiredNote').replace('*', '')}
                        <span className="text-rose-500">*</span>{' '}
                        {t('merchantComplaint.requiredNote').split('*')[1]}
                    </p>
                </div>

                {/* Form Card */}
                <form
                    onSubmit={submit}
                    className="space-y-8 rounded-3xl border border-slate-200/60 bg-white p-6 shadow-[0_10px_40px_-15px_rgba(15,23,42,0.08)] md:p-10"
                >
                    {/* ===== Section 1: Product ===== */}
                    <SectionCard
                        icon="fas fa-box-open"
                        iconBg="bg-blue-50 text-blue-600"
                        title={t('merchantComplaint.productInfo')}
                        subtitle={t('merchantComplaint.productInfoSub')}
                    >
                        <div className="space-y-4">
                            <InputField
                                label={t('merchantComplaint.selectProduct')}
                                required
                                error={errors.product_id}
                            >
                                <select
                                    value={data.product_id}
                                    onChange={(e) =>
                                        setData(
                                            'product_id',
                                            parseInt(e.target.value),
                                        )
                                    }
                                    className={INPUT_CLASS}
                                >
                                    <option value={-1}>
                                        {t('merchantComplaint.chooseProduct')}
                                    </option>
                                    {props.products.map((product) => (
                                        <option
                                            key={product.id}
                                            value={product.id}
                                        >
                                            {product.name}
                                        </option>
                                    ))}
                                </select>
                            </InputField>

                            <div className="flex items-center gap-3 text-xs text-slate-400">
                                <div className="h-px flex-1 bg-slate-200"></div>
                                <span className="font-medium">{t('merchantComplaint.or')}</span>
                                <div className="h-px flex-1 bg-slate-200"></div>
                            </div>

                            <InputField
                                label={t('merchantComplaint.barcodeLabel')}
                                required
                                error={errors.product_id}
                            >
                                <BarcodeInput
                                    value={data.barcode}
                                    onChange={handleBarcodeChange}
                                />
                            </InputField>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <InputField
                                    required
                                    label={t('merchantComplaint.batchNumber')}
                                    error={errors.batch_number}
                                >
                                    <input
                                        type="text"
                                        value={data.batch_number}
                                        onChange={(e) =>
                                            setData(
                                                'batch_number',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={t('merchantComplaint.batchPlaceholder')}
                                        className={INPUT_CLASS}
                                    />
                                </InputField>
                                <InputField
                                    required
                                    label={t('merchantComplaint.fabricationDate')}
                                    error={errors.fabrication_date}
                                >
                                    <input
                                        type="date"
                                        value={data.fabrication_date}
                                        onChange={(e) =>
                                            setData(
                                                'fabrication_date',
                                                e.target.value,
                                            )
                                        }
                                        className={INPUT_CLASS}
                                    />
                                </InputField>
                            </div>
                        </div>
                    </SectionCard>

                    <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

                    {/* ===== Section 2: Complaint ===== */}
                    <SectionCard
                        icon="fas fa-exclamation-circle"
                        iconBg="bg-rose-50 text-rose-500"
                        title={t('merchantComplaint.complaintDetails')}
                        subtitle={t('merchantComplaint.complaintDetailsSub')}
                    >
                        <div className="space-y-4">
                            <InputField
                                label={t('merchantComplaint.complaintType')}
                                required
                                error={errors.complaint_type_id}
                            >
                                <select
                                    value={data.complaint_type_id}
                                    onChange={(e) =>
                                        setData(
                                            'complaint_type_id',
                                            parseInt(e.target.value),
                                        )
                                    }
                                    className={INPUT_CLASS}
                                >
                                    <option value={-1}>
                                        {t('merchantComplaint.selectType')}
                                    </option>
                                    {props.types.map((type) => (
                                        <option key={type.id} value={type.id}>
                                            {localizedName(type, i18n.language)}
                                        </option>
                                    ))}
                                </select>
                            </InputField>

                            <InputField
                                label={t('merchantComplaint.comment')}
                                required
                                error={errors.comment}
                            >
                                <textarea
                                    rows={4}
                                    value={data.comment}
                                    onChange={(e) =>
                                        setData('comment', e.target.value)
                                    }
                                    placeholder={t('merchantComplaint.commentPlaceholder')}
                                    className={INPUT_CLASS}
                                ></textarea>
                            </InputField>

                            <InputField
                                label={t('merchantComplaint.voiceRecord')}
                                required={false}
                                error={errors.voice_note}
                            >
                                <VoiceRecorder
                                    onChange={(v: File | null) => {
                                        voiceFileRef.current = v;
                                        setData('voice_note', v);
                                    }}
                                />
                            </InputField>
                        </div>
                    </SectionCard>

                    <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

                    {/* ===== Section 3: Photos ===== */}
                    <SectionCard
                        icon="fas fa-camera"
                        iconBg="bg-violet-50 text-violet-600"
                        title={t('merchantComplaint.photoEvidence')}
                        subtitle={t('merchantComplaint.photoEvidenceSub')}
                    >
                        <InputField
                            label={t('merchantComplaint.photos')}
                            required={false}
                            error={errors.photos}
                        >
                            <PhotoUpload
                                onChange={(files: File[]) => {
                                    photoFilesRef.current = files;
                                    setData('photos', files);
                                }}
                            />
                        </InputField>
                    </SectionCard>

                    {/* ===== Actions ===== */}
                    <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-4 sm:flex-row">
                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-800"
                        >
                            <i className="fas fa-times-circle"></i> {t('merchantComplaint.cancel')}
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="cursor-pointer inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 px-10 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <i className="fas fa-paper-plane"></i>
                            {processing ? t('merchantComplaint.submitting') : t('merchantComplaint.submit')}
                        </button>
                    </div>
                </form>

                <p className="mt-6 text-center text-xs text-slate-400">
                    <i className="fas fa-lock mr-1"></i> {t('merchantComplaint.dataPrivacy')}
                </p>
            </div>
        </div>
    );
}
