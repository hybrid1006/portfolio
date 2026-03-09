import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const exportPDF = async (elementId: string, fileName: string) => {
    const element = document.getElementById(elementId);
    if (!element) return;

    try {
        // 1. HTML을 Canvas로 변환 (해상도 높임)
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#F8FAFC' // 배경색 지정
        });

        const imgData = canvas.toDataURL('image/png');

        // 2. PDF 설정 (A4 사이즈)
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgWidth = 210; // A4 가로
        const pageHeight = 297; // A4 세로
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;

        // 3. 첫 페이지 추가
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        // 4. 내용이 길 경우 다음 페이지 자동 생성
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        pdf.save(`${fileName}.pdf`);
    } catch (error) {
        console.error('PDF 생성 중 오류 발생:', error);
    }
};