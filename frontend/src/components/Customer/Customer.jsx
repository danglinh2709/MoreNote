import "./Customer.css";

function Customer() {
  return (
    <>
      <section className="customer">
        <h2>Khách hàng nói về MORENOTE như thế nào ?</h2>
        <div className="customer-container">
          <div className="customer-box">
            <i>⭐⭐⭐⭐⭐</i>
            <h3>Giải pháp đơn giản nhưng cực kỳ hiệu quả</h3>
            <p>
              Tôi đã thử qua rất nhiều ứng dụng ghi chú, nhưng More Note là ứng
              dụng tôi gắn bó lâu nhất. Giao diện thân thiện, dễ sử dụng, các
              tính năng đủ dùng mà không bị rối rắm, tôi kiểm soát công việc
              hằng ngày tốt hơn.
            </p>
            <div className="user-info">
              <img
                src="./imglist/z6825710276661_38b419c90d9f6dd4b2077ea24a89b590.jpg"
                alt=""
              />
              <span> Mr Jimmy</span>
            </div>
          </div>

          <div className="customer-box">
            <i>⭐⭐⭐⭐⭐</i>
            <h3>Ghi chú linh hoạt, bảo mật tuyệt đối</h3>
            <p>
              Là một người kỹ tính, tôi rất quan tâm đến quyền riêng tư. More
              Note khiến tôi yên tâm vì có mã PIN và không đòi hỏi quyền truy
              cập linh tinh như nhiều app khác. Một ứng dụng đáng tin cậy!
            </p>
            <div className="user-info">
              <img src="./imglist/z6825710388493_4c2be02b17ec85d906bfcd36b04a45d3.jpg" />
              <span> Mrs Linh</span>
            </div>
          </div>

          <div className="customer-box">
            <i>⭐⭐⭐⭐⭐</i>
            <h3>Trợ lý đắc lực cho người hay quên như tôi</h3>
            <p>
              Tôi hay quên lắm, nhưng từ khi có More Note, tôi làm việc ngăn nắp
              hơn hẳn. Đặc biệt thích tính năng nhắc nhở và danh sách việc cần
              làm. Ứng dụng nhỏ gọn, không hao pin, nhưng rất hữu ích.
            </p>
            <div className="user-info">
              <img
                src="./imglist/z6825710328351_5bdfa2f3cfcaf758d948ac39fa85f16d.jpg"
                alt="Mr Phuwin"
              />
              <span>Mr Phuwin</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Customer;
