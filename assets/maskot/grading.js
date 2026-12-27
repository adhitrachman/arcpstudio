// Color grading: ucapan dan posisi Snip mengikuti isi #grading-isi.
// Kosong: Snip di atas kotak "New grades are on the way." Terisi: Snip pindah ke atas video pertama dan teksnya berganti.
// Teks diatur lewat data-kosong dan data-terisi di elemen .intip.
{
  const isi=document.getElementById('grading-isi'),kotak=document.getElementById('grading-kosong'),snip=document.getElementById('grading-snip');
  if(isi&&kotak&&snip){
    const rumah=snip.parentNode,kata=snip.querySelector('.kata'),awal={gaya:snip.getAttribute('style'),href:snip.getAttribute('href'),kelas:kata.className,gayaKata:kata.getAttribute('style')};
    let kini=null;
    const cek=()=>{
      const v=isi.querySelector('iframe,video,img,.th'); let kartu=v; while(kartu&&kartu.parentNode!==isi)kartu=kartu.parentNode;
      if(kartu&&kartu===kini&&kartu.contains(snip))return; if(!kartu&&kini===false)return;
      if(kartu){
        if(kartu===v){const d=document.createElement('div'); isi.insertBefore(d,v); d.append(v); kartu=d}
        kini=kartu; kotak.hidden=true; isi.hidden=false; kartu.classList.add('kr','bd'); kartu.prepend(snip);
        snip.style.cssText='left:6px;right:auto;bottom:auto;top:-85px'; kata.className='kata ka'; kata.style.cssText='left:132px;right:auto;bottom:25px'; kata.textContent=snip.dataset.terisi;
        const a=v.closest('a[href]'); snip.href=a?a.href:'#grading'; if(a&&a.target){snip.target=a.target;snip.rel='noopener'}else snip.removeAttribute('target');
      }else{
        kini=false; kotak.hidden=false; isi.hidden=true; rumah.prepend(snip); snip.setAttribute('style',awal.gaya); snip.setAttribute('href',awal.href); snip.removeAttribute('target'); kata.className=awal.kelas; kata.setAttribute('style',awal.gayaKata); kata.textContent=snip.dataset.kosong;
      }
    };
    cek(); new MutationObserver(cek).observe(isi,{childList:true,subtree:true});
  }
}
