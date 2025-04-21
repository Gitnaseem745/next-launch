import { Variants } from "framer-motion"

// These animation variants are for the templates grid and card.
export const templatesContainer: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3,
        }
    },
    exit: {
        opacity: 0,
    }
}

export const templateVariant: Variants = {
    hidden: {
        opacity: 0,
        y: 50
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100,
            duration: 0.5,
        }
    },
    exit: {
        opacity: 0,
        y: 50
    }
}

// This animation variant is for the pricing cards.
export const pricingVariant: Variants = {
    hidden: {
        opacity: 0,
        y: 50,
        scale: 0.90,
    },
    visible: (type: string) => ({
        opacity: 1,
        y: 0,
        scale: type === "active" ? 1.05 : 1,
        transition: {
            type: "spring",
            stiffness: 100,
            duration: 0.5,
            delay: type === "active" ? 0.3 : 0.5,
        }
    }),
    exit: {
        opacity: 0,
        y: 50
    },
    inView: (type: string) => ({
        opacity: 1,
        y: 0,
        scale: type === "active" ? 1.05 : 1,
        transition: { type: "spring", stiffness: 100, duration: 0.5, delay: type === "active" ? 0.3 : 0.5, },
      })
}

// This animation variant is for the comparison cards.
export const comparisonVariant: Variants = {
    hidden:(isPositive: boolean) => ({ 
        opacity: 0, 
        scale: 0.8,
        x: isPositive ? -250 : 250
    }),
    inView: { 
        opacity: 1, 
        x: 0,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 50,
            duration: 0.8,
        },
    },
}

// These animation variants are for the FAQ section.
export const faqContainer: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3,
        },
    },
    exit: {
        opacity: 0,
    }
}

export const faqVariant: Variants = {
    hidden: {
        opacity: 0,
        y: 20
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100,
            duration: 0.5,
        },
    },
    exit: {
        opacity: 0,
        y: 20
    }
}

// These animation variants are for the Feautres section and card.
export const featuresContainer: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.5,
        }
    },
    exit: {
        opacity: 0,
    }
}

export const featureVariant: Variants = {
    hidden: {
        opacity: 0,
        y: 50
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100,
            duration: 0.5,
        }
    },
    exit: {
        opacity: 0,
        y: 50
    }
}

// This animation variant is for the video section.
export const videoVariant: Variants = {
    hidden: { 
        opacity: 0, 
        y: 50 
    },
    inView: { 
        opacity: 1, 
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100,
            duration: 0.5,
        } 
    },
};

// This animation variant is for the templates showcase section.
export const showcaseContainer: Variants = {
    hidden: {
        opacity: 0,
        y: 100,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            staggerChildren: 0.8,
        }
    },
    exit: {
        opacity: 0,
        y: 100
    }
}

export const showcaseChild: Variants = {
    hidden: {
        opacity: 0,
        y: 100,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100,
            duration: 0.3,
        }
    },
    exit: {
        opacity: 0,
        y: 100
    }
}


// This animation variant is for the onboarding card.
export const onboardingVariant: Variants = {
    hidden: {
        opacity: 0,
        y: 50,
    },
    inView: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100,
            duration: 0.3,
            delay: i * 0.3
        }
    }),
    exit: {
        opacity: 0,
        y: 50
    }
}

// This animation variant is for the contact form fields.
export const formFieldsVariants: Variants = {
    hidden: { 
        opacity: 0, 
        y: 20 
    },
    inView: (i: number) => ({ 
        opacity: 1, 
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100, 
            duration: 0.1,
            delay: i * 0.3, 
        } 
    }),
    exit: { 
        opacity: 0, 
        y: -20,
    }
}

// This animation variants are for the footer.
export const linksContainer: Variants = {
    hidden: {
        opacity: 0,
        y: 10,
    },
    inView: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.3,
            delayChildren: 0.2,
            staggerChildren: 0.7,
        },
    },
    exit: {
        opacity: 0,
        y: -10,
    },
};

export const linkVariant: Variants = {
    hidden: {
        opacity: 0,
        y: 10,
    },
    inView: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100,
            duration: 0.3,
        },
    },
    exit: {
        opacity: 0,
        y: -10,
    },
}
