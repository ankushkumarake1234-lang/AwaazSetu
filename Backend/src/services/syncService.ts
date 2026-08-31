import { OfflineResource } from '../models/OfflineResource';

export const getSyncManifest = async (query: any) => {
  const { language, version } = query;
  
  const filter: any = {};
  if (language) filter.language = language;
  
  // If version is provided, we can fetch resources that have been updated since that version.
  // For simplicity, we just return the full manifest for the requested language.
  
  const resources = await OfflineResource.find(filter).sort({ type: 1, resourceId: 1 });
  
  const manifest = {
    version: new Date().toISOString(), // Represents the current state version
    resources: resources.map(res => ({
      id: res._id,
      type: res.type,
      resourceId: res.resourceId,
      language: res.language,
      version: res.version,
      size: res.size,
      checksum: res.checksum,
      downloadUrl: `/api/sync/download/${res.type}/${res.resourceId}`,
      required: res.requiredForOffline
    }))
  };

  return manifest;
};

export const getSyncChanges = async (query: any) => {
  const { since } = query;
  
  if (!since) {
    throw new Error('since parameter (timestamp) is required');
  }

  const sinceDate = new Date(since);
  
  // Find resources updated after the given timestamp
  const updatedResources = await OfflineResource.find({ updatedAt: { $gte: sinceDate } });
  // Determine deleted resources if we tracked soft deletes (simplified for prototype)

  return {
    changes: updatedResources,
    timestamp: new Date().toISOString()
  };
};

export const registerOfflineResource = async (data: any) => {
  const resource = await OfflineResource.create(data);
  return resource;
};
