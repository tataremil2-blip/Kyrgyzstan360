import {headers} from 'next/headers';
import {hasPaidPdfAccess} from '@/lib/trip-pdf/access';
import {previewEnabled} from '@/lib/travel/demo.mjs';
import ExportPanel from './ExportPanel';
import LockedPdf from './LockedPdf';
import './pdf.css';

export default async function TripPdfPage(){
  return hasPaidPdfAccess(await headers()) ? <ExportPanel/> : <LockedPdf preview={previewEnabled()}/>;
}
