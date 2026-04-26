import {
  collection, doc, addDoc, updateDoc, deleteDoc,
  getDocs, getDoc, query, where, orderBy, serverTimestamp,
  onSnapshot, limit
} from 'firebase/firestore'

export const useFirestore = () => {
  const { $db } = useNuxtApp()

  // ── CENTRES ──────────────────────────────────────────────────────────────
  const getAllCenters = async () => {
    const snap = await getDocs(collection($db, 'centers'))
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  }

  const updateCenter = async (id: string, data: any) => {
    await updateDoc(doc($db, 'centers', id), data)
  }

  // ── FORMATIONS ───────────────────────────────────────────────────────────
  const getFormationsByCenter = async (centerId: string) => {
    const q = query(collection($db, 'formations'), where('center_id', '==', centerId))
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  }

  const getAllFormations = async () => {
    const snap = await getDocs(collection($db, 'formations'))
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  }

  const addFormation = async (data: any) => {
    return await addDoc(collection($db, 'formations'), { ...data, created_at: serverTimestamp() })
  }

  const updateFormation = async (id: string, data: any) => {
    await updateDoc(doc($db, 'formations', id), data)
  }

  const deleteFormation = async (id: string) => {
    await deleteDoc(doc($db, 'formations', id))
  }

  // ── LEADS ─────────────────────────────────────────────────────────────────
  const getLeadsByCenter = async (centerId: string) => {
    const formationsSnap = await getDocs(
      query(collection($db, 'formations'), where('center_id', '==', centerId))
    )
    const formationIds = formationsSnap.docs.map(d => d.id)
    if (!formationIds.length) return []

    const leads: any[] = []
    for (const fid of formationIds) {
      const q = query(collection($db, 'leads'), where('formation_id', '==', fid))
      const snap = await getDocs(q)
      snap.docs.forEach(d => {
        const formation = formationsSnap.docs.find(f => f.id === fid)
        leads.push({ id: d.id, ...d.data(), formation_title: formation?.data().title })
      })
    }
    return leads
  }

  const getAllLeads = async () => {
    const snap = await getDocs(collection($db, 'leads'))
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  }

  const addLead = async (data: any) => {
    return await addDoc(collection($db, 'leads'), { ...data, created_at: serverTimestamp() })
  }

  // ── PAYMENTS ──────────────────────────────────────────────────────────────
  const getPaymentsByCenter = async (centerId: string) => {
    const q = query(collection($db, 'lead_payments'), where('center_id', '==', centerId), orderBy('created_at', 'desc'))
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  }

  const getAllPayments = async () => {
    const snap = await getDocs(collection($db, 'lead_payments'))
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  }

  const submitPayment = async (data: any) => {
    return await addDoc(collection($db, 'lead_payments'), {
      ...data,
      status: 'pending',
      created_at: serverTimestamp(),
    })
  }

  const approvePayment = async (paymentId: string, centerId: string) => {
    await updateDoc(doc($db, 'lead_payments', paymentId), { status: 'approved' })
    // Unlock leads
    const accessRef = doc($db, 'center_access', centerId)
    await setDoc(accessRef, { center_id: centerId, has_active_access: true, updated_at: serverTimestamp() }, { merge: true })
  }

  const rejectPayment = async (paymentId: string) => {
    await updateDoc(doc($db, 'lead_payments', paymentId), { status: 'rejected' })
  }

  const getCenterAccess = async (centerId: string) => {
    const docSnap = await getDoc(doc($db, 'center_access', centerId))
    if (docSnap.exists()) return docSnap.data()
    return { has_active_access: false }
  }

  return {
    getAllCenters, updateCenter,
    getFormationsByCenter, getAllFormations, addFormation, updateFormation, deleteFormation,
    getLeadsByCenter, getAllLeads, addLead,
    getPaymentsByCenter, getAllPayments, submitPayment, approvePayment, rejectPayment, getCenterAccess,
  }
}

// Helper needed for approvePayment
import { setDoc } from 'firebase/firestore'
