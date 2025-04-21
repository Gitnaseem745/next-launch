"use client"

import { useEffect } from 'react'
import { useTemplateStore } from '@/store/templateStore'
import { useUser } from '@clerk/nextjs'

export function StoreInitializer() {
    const { fetchTemplates, fetchPurchases, clearPurchases } = useTemplateStore()
    const { user } = useUser()

    useEffect(() => {
        fetchTemplates()
        if (user?.id) {
            fetchPurchases(user.id)
        } else {
            clearPurchases();
        }
    }, [user?.id])

    return null
}
