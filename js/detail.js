function getQueryParam(name) {
  const results = new RegExp('[?&]' + name + '=([^&#]*)').exec(window.location.href);
  return results ? results[1] : null;
}

function stripHtmlTags(html) {
  return html.replace(/<[^>]*>/g, '');
}

function getDetail(id) {
  $.ajax({
    url: `./jsondata/detail${id}.json`,
    dataType: 'json',
    success: i => {
      const letter = i.letter
      const letterContent = letter.content
      const content = stripHtmlTags(letterContent)
      $('.letter').html(`
      <h3>来信详情</h3>
        <div class="details">
          <div class="letterTitle">
            <span>信件标题：</span>
            <p class="title">${letter.title}</p>
          </div>
          <div class="inf">
            <div class="uname">
              <span>来信人：</span>
              <p class="sender">${letter.sender}</p>
            </div>
            <div class="time">
              <span>提交时间：</span>
              <p class="postTime">${letter.postTime}</p>
            </div>
          </div>
          <div class="letterContent">
            <span>信件内容：</span>
            <p class="content">${content}</p>
          </div>
        </div>
      `)
      const answer = i.letter.replys[0]
      const answerContent = answer.repContent
      const repContent = stripHtmlTags(answerContent)
      $('.answer').html(`
      <h3>回复详情</h3>
        <div class="details">
          <div class="inf">
            <div class="uname">
              <span>回复处室：</span>
              <p class="repOrg">${answer.repOrg}</p>
            </div>
            <div class="time">
              <span>回复时间：</span>
              <p class="repTime">${answer.repTime}</p>
            </div>
          </div>
          <div class="letterContent">
            <span>回复内容：</span>
            <p class="repContent">${repContent}</p>
          </div>
        </div>
      `)
    },
    error: e => {
      const modalObj = $('.modal')
      const modal = new bootstrap.Modal(modalObj)
      modal.show()
      $('.btn-primary').click(() => {
        location.href = 'index.html'
      })
    }
  })
}

const userId = getQueryParam('id')
getDetail(userId)