self.onmessage=e=>{const text=String(e.data?.text||"");self.postMessage({words:text.trim()?text.trim().split(/\s+/).length:0,chars:text.length})};
