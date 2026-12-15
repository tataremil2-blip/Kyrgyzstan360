import {headers} from 'next/headers';
import {hasPaidPdfAccess} from '@/lib/trip-pdf/access';
import ExportPanel from './ExportPanel';
import LockedPdf from './LockedPdf';
import './pdf.css';

export default async function TripPdfPage(){
  return hasPaidPdfAccess(await headers()) ? <ExportPanel/> : <LockedPdf/>;
}
