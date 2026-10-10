function show_title(containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = `
    
      <h2 class="focus-main">
        <span>هدف :  ${state.job}</span> <span class="green">
        با هدف: ${state.money} سود
      </span>
      </h2>
      <small class="focus-sub">ویژگیها : " ${state.benefit} - ${state.rival} " </div> 
  `;
}