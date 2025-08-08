function getList(num) {
  $.ajax({
    url: `./jsondata/letter${num}.json`,
    dataType: 'json',
    success: i => {
      $('tbody').html(i.letters.map(e => `
        <tr>
          <td class="title"><a href="detail.html?id=${e.letterId}">${e.title}</a></td>
          <td class="chnlName">${e.chnlName}</td>
          <td class="sender">${e.sender}</td>
          <td class="status">${e.status}</td>
          <td class="lastTime">${e.lastTime}</td>
        </tr>
        `).join(''))
    }
  })
}

function skip() {
  $('.no').removeClass('no')
  if($('.active').data('id') === 1) {
    $('.first, .prev').addClass('no')
  }
  if($('.active').data('id') === 8) {
    $('.end, .next').addClass('no')
  }
}

function active(obj) {
  $('.active').removeClass('active')
  $(`li[data-id='${obj}']`).addClass('active')
}

getList(1)
skip()

$('.nav li').click(function(e) {
  if(e.target.dataset.id) {
    getList(e.target.dataset.id)
    active(e.target.dataset.id)
    skip()
  }
  if($(this).hasClass('first')) {
    getList(1)
    active(1)
    skip()
  }
  if($(this).hasClass('end')) {
    getList(8)
    active(8)
    skip()
  }
  let tagNum = $('.active').data('id')
  if(tagNum > 1 && tagNum <= 8) {
    if($(this).hasClass('prev')) {
      tagNum--
      getList(tagNum)
      active(tagNum)
      skip()
    }
  }
  if(tagNum >= 1 && tagNum <8) {
    if($(this).hasClass('next')) {
      tagNum++
      getList(tagNum)
      active(tagNum)
      skip()
    }
  }
})