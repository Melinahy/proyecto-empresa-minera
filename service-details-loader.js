// ===== FUNCIÓN: Renderizar el timeline del proceso =====
// IMPORTANTE: Esta función debe estar ANTES del addEventListener
/**
 * Renderiza el timeline del proceso si existe en los datos del servicio
 * @param {Object} serviceData - Datos del servicio actual
 * @returns {string} HTML del timeline o string vacío si no existe
 */
function renderProcessTimeline(serviceData) {
  // Verificar si el servicio tiene timeline
  if (!serviceData.processTimeline) {
    return "";
  }

  const timeline = serviceData.processTimeline;

  // Generar los items del timeline
  const timelineItems = timeline.steps
    .map(
      (step) => `
    <div class="timeline-item">
      <div class="timeline-icon">${step.number}</div>
      <div class="timeline-content">
        <div class="timeline-step">${step.label}</div>
        <h3 class="timeline-heading">${step.heading}</h3>
        <p class="timeline-description">${step.description}</p>
      </div>
    </div>
  `,
    )
    .join("");

  // Retornar el HTML completo del timeline
  return `
    <div class="timeline-container">
      <h2 class="timeline-title">${timeline.title}</h2>
      <div class="timeline">
        ${timelineItems}
      </div>
    </div>
  `;
}
// ===== FIN FUNCIÓN =====

// Script para cargar dinámicamente el detalle del servicio
document.addEventListener("DOMContentLoaded", function () {
  // Obtener el ID del servicio de la URL
  const urlParams = new URLSearchParams(window.location.search);
  const serviceId = urlParams.get("id");

  // Si no hay ID, usar el servicio 1 por defecto
  const currentServiceId = serviceId ? parseInt(serviceId) : 1;

  // Obtener los datos del servicio
  const service = servicesData[currentServiceId];

  if (service) {
    // Actualizar el título de la página
    document.title = service.name + " - Service Details";

    // Actualizar breadcrumb
    const breadcrumbTitle = document.querySelector(
      ".breadcrumb-wrapper .page-heading h1",
    );
    if (breadcrumbTitle) {
      breadcrumbTitle.textContent = service.name;
    }

    // Actualizar imagen principal
    const mainImage = document.querySelector(".details-image img");
    if (mainImage) {
      mainImage.src = service.mainImage;
      mainImage.alt = service.name;
    }

    // Actualizar título del contenido
    const contentTitle = document.querySelector(".details-content h3");
    if (contentTitle) {
      contentTitle.textContent = service.title;
    }

    // Actualizar descripciones
    const paragraphs = document.querySelectorAll(".details-content > p");
    if (paragraphs.length >= 1)
      paragraphs[0].textContent = service.description1;
    if (paragraphs.length >= 2)
      paragraphs[1].textContent = service.description2;
    if (paragraphs.length >= 3)
      paragraphs[2].textContent = service.description3;

    // Actualizar video thumbnail
    const videoThumb = document.querySelector(".video-thumb img");
    if (videoThumb) {
      videoThumb.src = service.videoThumb;
      videoThumb.alt = service.name + " video";
    }

    // Actualizar enlace del video
    const videoLink = document.querySelector(".video-btn");
    if (videoLink) {
      videoLink.href = service.videoUrl;
    }

    // Actualizar beneficios
    const benefitsList = document.querySelector(
      ".details-video-items .content ul.list",
    );
    if (benefitsList && service.benefits) {
      benefitsList.innerHTML = "";
      service.benefits.forEach((benefit) => {
        const li = document.createElement("li");
        li.innerHTML = `<i class="fa-regular fa-circle-check"></i> ${benefit}`;
        benefitsList.appendChild(li);
      });
    }

    // ===== NUEVO: Renderizar el timeline del proceso =====
    const timelineContainer = document.getElementById(
      "process-timeline-container",
    );
    if (timelineContainer) {
      timelineContainer.innerHTML = renderProcessTimeline(service);
    }
    // ===== FIN NUEVO =====

    // Actualizar imágenes de galería
    const galleryImages = document.querySelectorAll(".image-area .thumb img");
    if (galleryImages.length >= 1) {
      galleryImages[0].src = service.image1;
      galleryImages[0].alt = service.name;
    }
    if (galleryImages.length >= 2) {
      galleryImages[1].src = service.image2;
      galleryImages[1].alt = service.name;
    }

    // Actualizar FAQ title y description
    const faqTitle = document.querySelector(".details-content h3:last-of-type");
    if (faqTitle) {
      faqTitle.textContent = service.faqTitle;
    }

    const faqDescription = document.querySelector(
      ".details-content > p:last-of-type",
    );
    if (faqDescription) {
      faqDescription.textContent = service.faqDescription;
    }

    // Actualizar FAQs
    if (service.faqs && service.faqs.length > 0) {
      const accordionContainer = document.querySelector(".accordion");
      if (accordionContainer) {
        accordionContainer.innerHTML = "";

        service.faqs.forEach((faq, index) => {
          const faqId = `faq${index + 1}`;
          const isFirst = index === 0;
          const accordionItem = document.createElement("div");
          accordionItem.className = `accordion-item mb-3 wow fadeInUp`;
          accordionItem.setAttribute("data-wow-delay", `.${3 + index * 2}s`);

          accordionItem.innerHTML = `
                        <h5 class="accordion-header">
                            <button class="accordion-button ${
                              isFirst ? "" : "collapsed"
                            }" type="button" 
                                    data-bs-toggle="collapse" data-bs-target="#${faqId}" 
                                    aria-expanded="${isFirst}" aria-controls="${faqId}">
                                ${faq.question}
                            </button>
                        </h5>
                        <div id="${faqId}" class="accordion-collapse collapse ${
                          isFirst ? "show" : ""
                        }" 
                             data-bs-parent="#accordion">
                            <div class="accordion-body">
                                ${faq.answer}
                            </div>
                        </div>
                    `;

          accordionContainer.appendChild(accordionItem);
        });
      }
    }

    // Actualizar el sidebar de servicios con el servicio activo
    updateServicesSidebar(currentServiceId);
  }
});

// Función para actualizar el sidebar de servicios
function updateServicesSidebar(activeServiceId) {
  const sidebarList = document.querySelector(".widget-categories ul");
  if (sidebarList && allServicesList) {
    sidebarList.innerHTML = "";

    allServicesList.forEach((service) => {
      const li = document.createElement("li");
      if (service.id === activeServiceId) {
        li.className = "active";
      }

      li.innerHTML = `
                <a href="service-details.html?id=${service.id}">${service.name}</a>
                <i class="fa-solid fa-arrow-right-long"></i>
            `;

      sidebarList.appendChild(li);
    });
  }
}
