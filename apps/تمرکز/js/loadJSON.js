    function loadJSON(ev){
      const f=ev.target.files?.[0];
      if(!f)return;
      const r=new FileReader();
      r.onload=()=>{
        try{
          const x=JSON.parse(r.result);
          state=normalizeLoadedState(x);
          document.getElementById("setup").classList.add("hidden");
          document.getElementById("app").classList.remove("hidden");
          if(state.finished) renderReport(); else render();
        }catch(e){
          console.error("JSON load error:",e);
          alert("فایل JSON خوانده شد، اما ساختار آن با نسخه فعلی برنامه سازگار نیست.\n\nجزئیات: "+(e?.message||"خطای نامشخص"));
        }
        ev.target.value="";
      };
      r.onerror=()=>{alert("خواندن فایل JSON ممکن نشد.");ev.target.value=""};
      r.readAsText(f,"UTF-8");
    }