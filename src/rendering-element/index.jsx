export default function RenderingElemen() {
    const username = "Thanh"
    const title = "Em"
    const description = "Ben nhau bao lau, roi mot ngay binh thuong em chot mat di cam giac tung yeu nhau. Em la tat ca trong anh, va ngay khong em, la dieu xua nay anh khong thich khi nghi den."

    const rederSong = () => {
        return (
            <div>
                <h1>Ten bai hat: {title}</h1>
                <p>Loi bai hat: {description}</p>
            </div>
        );
    };

    return (
        <div>
            <h1>RenderingElemen </h1>
            <div>{username}</div>
            {rederSong()}
        </div>
    );
}