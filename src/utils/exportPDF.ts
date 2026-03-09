import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const exportPDF = async (elementId: string, fileName: string) => {
    const element = document.getElementById(elementId);
    if (!element) return;

    // 1. 스타일 백업
    const originalStyle = element.style.cssText;

    try {
        // [수정 포인트] 하단 배경색 처리를 위해 높이 계산
        const width = element.offsetWidth;
        const a4RatioHeight = width * 1.414; // A4 한 장의 비율

        // 현재 컨텐츠가 A4 한 장보다 짧다면, 배경색이 끝까지 나오도록 높이를 강제 지정
        if (element.offsetHeight < a4RatioHeight) {
            element.style.minHeight = `${a4RatioHeight}px`;
        }

        // 1. HTML을 Canvas로 변환
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#F8FAFC' // 여기서 지정한 배경색이 빈 공간에 채워집니다.
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.8);

        // 2. PDF 설정 (A4 사이즈)
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgWidth = 210;
        const pageHeight = 297;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;

        // 3. 첫 페이지 추가
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        // 4. 내용이 길 경우 다음 페이지 생성 (기존 로직 유지)
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        pdf.save(`${fileName}.pdf`);
    } catch (error) {
        console.error('PDF 생성 중 오류 발생:', error);
    } finally {
        // [수정 포인트] 작업 완료 후 스타일 원복
        element.style.cssText = originalStyle;
    }
};