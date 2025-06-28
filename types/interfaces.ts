import { JSX } from "react";
import { IconType } from "react-icons/lib";

export interface Review {
    user: {
        id: string;
        name: string;
        email: string;
        image: string;
    };
    rating: number;
    comment: string;
    createdAt: string;
  }

  export interface TemplateMeta {
    title: string; // title of the template
    description: string; // description of the template
    category: string; // category of the template
    thumbnailImage: string; // URL of the thumbnail image
    updatedAt?: string; // date and time when the template was last updated
  }
  
  export interface Template {
    id: string; // unique identifier for the template
    title: string; // title of the template
    description: string; // description of the template
    category: string; // category of the template
    tags: string[]; // tags of the template
    price: number; // price of the template
    currency: string; // currency of the template
    isFree: boolean; // whether the template is free or not
    author: {
        id: string; // unique identifier for the author
        name: string; // name of the author
        email: string; // email of the author
        image: string; // image of the author
    }; // author of the template
    techStack: string[]; // technology stack used in the template
    previewURL: string; // URL of the live preview
    downloadURL: string; // URL of the download link
    thumbnailImage: string; // URL of the thumbnail image
    thumbnailGif: string; // URL of the thumbnail video
    filesIncluded: string[]; // files included in the template
    license: string; // license of the template
    salesCount: number; // number of sales of the template
    reviews: Review[]; // reviews of the template
    sections: string[]; // sections of the template
    features: string[]; // features of the template
    status?: "published" | "draft" | "archived"; // status of the template
    createdAt?: string; // date and time when the template was created
    updatedAt?: string; // date and time when the template was last updated
    isPurchased: boolean; // whether the template has been purchased or not
  }

  export interface Purchase {
    id?: string;
    userId: string;
    templateId: string;
    paymentId: string;
    orderId: string;
    paymentAmount: number;
    paymentCurrency: string;
    status: string;
    purchaseDate: string;
    template: Template;
    createdAt: string;
    verifiedAt: string;
    updatedAt: string;
}

export interface TemplateStore {
    templates: Template[];
    allTemplates: Template[];
    purchases: Purchase[];
    lastTemplateFetch: number;
    lastPurchaseFetch: { [key: string]: number };
    activeFilters: {
        category: string;
        price: string;
    };

    setTemplates: (templates: Template[]) => void;
    addTemplate: (template: Template) => void;

    setPurchases: (purchases: Purchase[]) => void;
    addPurchase: (purchase: Purchase) => void;

    fetchTemplates: () => Promise<void>;
    fetchPurchases: (userId: string, token: string) => Promise<void>;
    fetchDownloadURL: (userId: string, templateId: string, token: string) => Promise<string>;
    
    clearPurchases: () => void;
    setActiveFilters: (filters: { category: string; price: string }) => void;
    applyFilters: () => void;
    clearFilters: () => void;
}

export interface RazorpayResponse {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
}

export interface RazorpayCheckoutProps {
    template: Template;
    onSuccess: () => void;
    onError: () => void;
}

  export interface Filter {
    category: string;
    price: string;
  }

  export interface FilterSidebarProps {
    isOpen: boolean;
    onClose: () => void;
  }

  export interface TemplateCardProps {
    template: Template;
    className?: string;
}

export interface siteConfigType {
    title: string;
    description: string;
    keywords: string;
    siteUrl: string;
    author: string;
    twitterHandle: string;
    ogImage: string;
    email: string;
    personalMail: string;
    linkedin: string;
    github: string;
    twitter: string;
    themes: string[];
    defaultTheme: string;

    navigation: {
        pages: {
            name: string;
            link: string;
            icon: IconType;
        }[];
        social: {
            name: string;
            link: string;
            icon: IconType;
        }[];
        buttons: {
            signIn: string;
            signUp: string;
        };
        sidebar: {
            title: string;
            menus: {
                navigation: string;
                social: string;
            };
            footerText: string;
        };
    };

    home: {
        sections: {
            hero: {
                alertMessage: string;
                firstHeadline: string;
                secondHeadline: string;
                tagline: string;
                buttonText: string;
                heroVideoUrl: string;
            };
            features: {
                headline: string;
                tagline: string;
                features: {
                    heading: string;
                    text: string;
                    mockup: string;
                    mockupSize: string;
                    mockupPosition: string;
                    video?: string;
                }[];
            };
            showcase: {
                headline: string;
                tagline: string;
                templates: {
                    category: string;
                    title: string;
                    description: string;
                    videoSrc: string;
                    primaryButton: {
                        label: string;
                        href: string;
                    };
                    secondaryButton: {
                        label: string;
                        href: string;
                    };
                    techStack: string[];
                }[];
            };
            onboarding: {
                firstHeadline: string;
                secondHeadline: string;
                tagline: string;
                steps: {
                    title: string;
                    description: string;
                    img?: string;
                    mockup?: () => JSX.Element;
                }[];
            };
            testimonials: {
                headline: string;
                tagline: string;
                testimonials: {
                    logo?: string
                    title: string
                    highlightedText: string
                    remainingText: string
                    quote: string
                    author: {
                        name: string
                        role: string
                        avatar: string
                    }
                }[];
            };
            pricing: {
                headline: string;
                tagline: string;
                plans: {
                    title: string;
                    description: string;
                    price: string;
                    duration: string;
                    type: 'active' | 'disabled';
                    buttonText: string;
                    features: {
                        text: string;
                        type: 'positive' | 'negative' | 'limited';
                    }[];
                }[];
                paymentMethods: string[];
            };
            comparison: {
                headline: string;
                tagline: string;
                features: {
                    ours: {
                        name: string;
                        description: string;
                    }[];
                    others: {
                        name: string;
                        description: string;
                    }[];
                };
                cta: {
                    headline: string;
                    tagline: string;
                }
            };
            faq: {
                headline: string;
                tagline: string;
                faqs: {
                    [key: string]: {
                        question: string;
                        answer: string;
                        icon: IconType
                    }[];
                };
                categories: {
                    id: string;
                    label: string;
                }[];
            };
        };
    };

    templates: {
        sections: {
            header: {
                title: string;
                filter: {
                    title: string;
                    sidebar: {
                        title: string;
                        categories: {
                            title: string;
                            categories: string[];
                        };
                        prices: {
                            title: string;
                            prices: string[];
                        };
                        buttons: {
                            apply: string;
                            clear: string;
                        };
                    }
                }
            };
        };
    };

    contact: {
        headline: string;
        tagline: string;
        form: {
            fields: {
                id: string;
                label: string;
                type: string;
                placeholder: string;
            }[];
            services: {
                id: string;
                label: string;
            }[];
            submitButtonText: string;
        };
        info: {
            sections: {
                chat?: {
                    headline: string;
                    tagline: string;
                    options: {
                        Icon: IconType;
                        text: string;
                        href: string;
                    }[];
                };
                call?: {
                    headline: string;
                    tagline: string;
                    numbers: {
                        Icon: IconType;
                        number: string;
                    }[];
                };
                visit?: {
                    headline: string;
                    tagline: string;
                    addresses: {
                        Icon: IconType;
                        address: string;
                    }[];
                };
            };
        };
    };

    refunds: {
        headline: string;
        tagline: string;
        faqs: {
            question: string;
            answer: string;
            icon: IconType;
        }[];
    };
    
    policy?: {
        headline: string;
        tagline: string;
    };
    
    terms?: {
        headline: string;
        tagline: string;
        faqs: {
            question: string;
            answer: string;
          }[];
    };

    footer: {
        footerLinks: Record<string, {
            title: string;
            items: {
                name: string;
                href: string;
                isNew?: boolean;
            }[];
        }>,
        bottomLinks: {
            href: string; 
            icon: IconType
        }[];
        copyright: string;
    };

}
