
$(".m_nav").hide();
$(".m_btn").click(function(){
 $(".m_nav").slideToggle()
})
/* Toggle 기능(제이쿼리 효과 검색하면 나옴)
   slideToggle() --> slideUp <-> slideDown
   fadeToggle() --> fainIn <-> fadeOut
   Toggle() --> show() <-> hide()
   toggleClass('클래스이름') --> addClass('클래스이름') <-> removeClass('클래스명') 
*/