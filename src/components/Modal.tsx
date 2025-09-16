'use client'

import { useEffect } from 'react'

interface ModalProps {
    isOpen: boolean
    onClose: () => void
    type: 'privacy' | 'terms' | 'contact' | 'contact1'
}

export default function Modal({ isOpen, onClose, type }: ModalProps) {
    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://quotecapture.debuggedsoftware.com//embed.js';
        script.setAttribute('data-form-id', 'bb3cbdebb8da');
        script.setAttribute('data-container', 'quote-form-container');
        document.head.appendChild(script);

        return () => {
            document.head.removeChild(script);
        };
    }, []);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose()
            }
        }

        document.addEventListener('keydown', handleEscape)
        return () => document.removeEventListener('keydown', handleEscape)
    }, [isOpen, onClose])

    const getModalContent = () => {
        switch (type) {
            case 'privacy':
                return {
                    title: 'Privacy Policy',
                    content: (
                        <div className="space-y-4">
                            <h3 className="font-semibold text-lg">Last Updated: October 15, 2023</h3>

                            <div>
                                <h4 className="font-semibold mt-4 mb-2">Information We Collect</h4>
                                <p>We value your privacy. WonderWeb does not collect personal information unless explicitly provided by you through our contact form.</p>
                            </div>

                            <div>
                                <h4 className="font-semibold mt-4 mb-2">Cookies</h4>
                                <p>We use minimal cookies to enhance your experience. These include functionality cookies that remember your preferences.</p>
                            </div>

                            <div>
                                <h4 className="font-semibold mt-4 mb-2">Third-Party Services</h4>
                                <p>When we redirect you to external websites, their own privacy policies apply. We encourage you to review the privacy policies of these sites.</p>
                            </div>

                            <div>
                                <h4 className="font-semibold mt-4 mb-2">Changes to This Policy</h4>
                                <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>
                            </div>
                        </div>
                    )
                }
            case 'terms':
                return {
                    title: 'Terms of Service',
                    content: (
                        <div className="space-y-4">
                            <h3 className="font-semibold text-lg">Last Updated: October 15, 2023</h3>

                            <div>
                                <h4 className="font-semibold mt-4 mb-2">Acceptance of Terms</h4>
                                <p>By accessing and using WonderWeb, you accept and agree to be bound by the terms and provision of this agreement.</p>
                            </div>

                            <div>
                                <h4 className="font-semibold mt-4 mb-2">Use License</h4>
                                <p>Permission is granted to temporarily use WonderWeb for personal, non-commercial transitory viewing only.</p>
                            </div>

                            <div>
                                <h4 className="font-semibold mt-4 mb-2">Disclaimer</h4>
                                <p>The websites featured on WonderWeb are created and maintained by third parties. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites.</p>
                            </div>

                            <div>
                                <h4 className="font-semibold mt-4 mb-2">Limitations</h4>
                                <p>In no event shall WonderWeb or its suppliers be liable for any damages arising out of the use or inability to use the service.</p>
                            </div>
                        </div>
                    )
                }
            case 'contact':
                return {
                    title: 'Contact Us',
                    content: (
                        <>
                            <div id="quote-form-container"></div>

                        </>

                    )
                }
            case 'contact1':
                return {
                    title: 'Contact Us',
                    content: (
                        <div className="space-y-6">
                            <p>We&apos;d love to hear from you! Whether you have a website suggestion, feedback, or just want to say hello.</p>

                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold mb-2">Submit a Website</h3>
                                <p className="mb-4">Found an amazing website you think we should feature?</p>
                                <form>
                                    <div className="mb-4">
                                        <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="website-url">
                                            Website URL
                                        </label>
                                        <input
                                            className="bg-white appearance-none border border-gray-200 rounded-lg w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:border-primary-500"
                                            id="website-url"
                                            type="url"
                                            placeholder="https://example.com"
                                        />
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="message">
                                            Why should we feature this site?
                                        </label>
                                        <textarea
                                            className="bg-white appearance-none border border-gray-200 rounded-lg w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:border-primary-500"
                                            id="message"
                                            rows={3}
                                            placeholder="Tell us what makes this site special..."
                                        />
                                    </div>
                                    <button
                                        className="bg-primary-500 hover:bg-primary-600 text-white font-medium py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-colors"
                                        type="button"
                                    >
                                        Submit Suggestion
                                    </button>
                                </form>
                            </div>
                        </div>
                    )
                }
        }
    }

    if (!isOpen) return null

    const { title, content } = getModalContent()

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 modal"
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onClose()
                }
            }}
        >
            <div className="bg-white rounded-2xl shadow-2xl w-11/12 max-w-2xl mx-auto p-6 modal-content">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="text-gray-600">
                    {content}
                </div>
            </div>
        </div>
    )
}
